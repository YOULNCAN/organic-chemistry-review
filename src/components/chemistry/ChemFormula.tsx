import katex from 'katex';
import React, { useMemo } from 'react';

export interface ChemFormulaProps {
  readonly text: string;
  readonly className?: string;
}

/**
 * 将含 LaTeX 命令（如 \text{NaOH}、\Delta）的字符串走 KaTeX 渲染；
 * 若为普通文本化学式（如 H2SO4、AgNO3、SN2、sp3），自动排版角标与上标。
 */
function formatPlainChemToHtml(input: string): string {
  const escaped = input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 替换常见化学与反应记号
  return escaped
    .replace(/\bS_?N([12])\b/g, 'S<sub>N</sub>$1')
    .replace(/\bE([12])\b/g, 'E$1')
    .replace(/\b(sp)([123])\b/g, '$1<sup>$2</sup>')
    .replace(/([A-Za-z)\]])(\d+)/g, '$1<sub>$2</sub>')
    .replace(/\s-\u003e\s|\s->\s/g, ' → ');
}

export const ChemFormula: React.FC<Readonly<ChemFormulaProps>> = ({ text, className = '' }) => {
  const renderedHtml = useMemo(() => {
    const trimmed = text.trim();
    const looksLikeLatex = /\\[a-zA-Z]+|[_^{}]/.test(trimmed);
    if (looksLikeLatex) {
      try {
        return katex.renderToString(trimmed, {
          throwOnError: false,
          displayMode: false,
          strict: false,
        });
      } catch {
        return formatPlainChemToHtml(trimmed);
      }
    }
    return formatPlainChemToHtml(trimmed);
  }, [text]);

  return (
    <span
      className={`inline-block align-baseline ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};
