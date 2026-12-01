from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent.parent
SAMPLES_DIR = BASE_DIR / "materials" / "extracted" / "samples"
CHAPTERS_DIR = BASE_DIR / "src" / "data" / "chapters"
REPORT_PATH = SAMPLES_DIR / "smiles_validation_report.json"

ORGANIC_SUBSET = {"B", "C", "N", "O", "P", "S", "F", "Cl", "Br", "I", "b", "c", "n", "o", "p", "s"}
VALID_TWO_LETTER = {"Cl", "Br"}

TOKEN_RE = re.compile(
    r"""
    (\[[^\]]+\])        | # bracket atom
    (%\d{2})            | # 2-digit ring closure
    (\d)                | # 1-digit ring closure
    (Cl|Br)             | # 2-letter organic subset
    (@@|@)              | # chirality (if outside bracket, invalid)
    ([BCNOPSFIbcnops])  | # 1-letter organic subset
    ([-=#$:/\\().])       # bonds, branches, dot
    """,
    re.VERBOSE,
)

BRACKET_ATOM_RE = re.compile(
    r"^\["
    r"(\d+)?"                                  # optional isotope
    r"([A-Z][a-z]?|b|c|n|o|p|s|se|as)"         # element symbol
    r"(@@|@)?"                                 # chirality
    r"(H\d*)?"                                 # explicit H count
    r"([+-]\d*|[+]+|[-]+)?"                    # charge
    r"(:\d+)?"                                 # atom map
    r"\]$"
)


def validate_smiles(smiles: str) -> tuple[bool, str]:
    if not isinstance(smiles, str) or not smiles.strip():
        return False, "Empty or non-string SMILES"
    if any(ch.isspace() for ch in smiles):
        return False, "SMILES contains whitespace"

    pos = 0
    tokens: list[str] = []
    n = len(smiles)
    while pos < n:
        m = TOKEN_RE.match(smiles, pos)
        if not m:
            return False, f"Illegal token at index {pos}: {smiles[pos:pos+6]!r}"
        tok = m.group(0)
        if tok in {"@", "@@"}:
            return False, f"Bare chirality token {tok!r} outside brackets"
        tokens.append(tok)
        pos = m.end()

    if not tokens:
        return False, "No tokens parsed"

    # Check balanced parentheses and disallow empty ()
    paren_depth = 0
    prev_tok = None
    has_atom = False
    open_rings: dict[str, int] = {}
    component_idx = 0

    bond_tokens = {"-", "=", "#", "$", ":", "/", "\\"}

    for idx, tok in enumerate(tokens):
        if tok == "(":
            if prev_tok is None or prev_tok in {"(", "."} or prev_tok in bond_tokens:
                return False, f"Invalid branch start at token {idx}"
            paren_depth += 1
        elif tok == ")":
            if paren_depth <= 0:
                return False, f"Unmatched ')' at token {idx}"
            if prev_tok == "(" or prev_tok in bond_tokens or prev_tok == ".":
                return False, f"Empty or dangling branch before ')' at token {idx}"
            paren_depth -= 1
        elif tok == ".":
            if prev_tok is None or prev_tok in {"(", "."} or prev_tok in bond_tokens:
                return False, f"Invalid component separator '.' at token {idx}"
            if open_rings:
                return False, f"Unclosed ring(s) {sorted(open_rings)} before '.'"
            component_idx += 1
        elif tok in bond_tokens:
            if prev_tok is None or prev_tok == "." or prev_tok in bond_tokens:
                return False, f"Dangling or consecutive bond {tok!r} at token {idx}"
            if idx + 1 >= len(tokens):
                return False, f"Trailing bond {tok!r} at token {idx}"
        elif tok.startswith("%") or tok.isdigit():
            if prev_tok is None or prev_tok in {"(", ")"}:
                return False, f"Ring closure {tok!r} not attached to an atom at token {idx}"
            if tok in open_rings:
                if open_rings[tok] == idx - 1:
                    return False, f"Self-loop ring closure {tok!r} on same atom"
                del open_rings[tok]
            else:
                open_rings[tok] = idx
        elif tok.startswith("["):
            bm = BRACKET_ATOM_RE.match(tok)
            if not bm:
                return False, f"Malformed bracket atom: {tok}"
            has_atom = True
        else:
            if tok not in ORGANIC_SUBSET:
                return False, f"Unknown atom token: {tok}"
            has_atom = True

        prev_tok = tok

    if not has_atom:
        return False, "SMILES contains no atoms"
    if paren_depth != 0:
        return False, f"Unclosed '(' count={paren_depth}"
    if prev_tok in bond_tokens or prev_tok == ".":
        return False, f"Dangling trailing token {prev_tok!r}"
    if open_rings:
        return False, f"Unclosed ring closures: {sorted(open_rings.keys())}"

    return True, "ok"


def collect_smiles_entries(node: Any, path: str, out: list[dict[str, Any]]) -> None:
    if isinstance(node, dict):
        if node.get("kind") == "smiles" and "smiles" in node:
            out.append(
                {
                    "path": path,
                    "label": node.get("label", ""),
                    "smiles": node.get("smiles"),
                }
            )
        for k, v in node.items():
            collect_smiles_entries(v, f"{path}.{k}", out)
    elif isinstance(node, list):
        for i, item in enumerate(node):
            collect_smiles_entries(item, f"{path}[{i}]", out)


def main() -> None:
    target_files: list[Path] = []
    if CHAPTERS_DIR.exists():
        target_files.extend(sorted(CHAPTERS_DIR.glob("*.json")))
    if not target_files:
        sample_files = sorted(SAMPLES_DIR.glob("*.json"))
        target_files = [p for p in sample_files if p.name != "smiles_validation_report.json"]

    results: list[dict[str, Any]] = []
    passed = 0
    failed = 0

    for sf in target_files:
        data = json.loads(sf.read_text(encoding="utf-8"))
        entries: list[dict[str, Any]] = []
        collect_smiles_entries(data, sf.name, entries)
        for entry in entries:
            ok, msg = validate_smiles(entry["smiles"])
            if ok:
                passed += 1
            else:
                failed += 1
            results.append(
                {
                    "file": sf.name,
                    "path": entry["path"],
                    "label": entry["label"],
                    "smiles": entry["smiles"],
                    "valid": ok,
                    "message": msg,
                }
            )

    report = {
        "total": passed + failed,
        "passed": passed,
        "failed": failed,
        "results": results,
    }
    REPORT_PATH.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"SMILES validation: total={report['total']}, passed={passed}, failed={failed}")
    if failed > 0:
        for r in results:
            if not r["valid"]:
                print(f"  FAIL: {r['file']} | {r['label']} | {r['smiles']} -> {r['message']}")
        raise SystemExit(1)


if __name__ == "__main__":
    main()
