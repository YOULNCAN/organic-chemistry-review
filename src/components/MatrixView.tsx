import React, { useEffect, useState } from 'react';
import { CheckCircle2, Table2 } from 'lucide-react';
import type { ComparisonMatrix } from '../types/chemistry';
import { ChemFormula } from './chemistry/ChemFormula';
import { MechanismSvgGallery } from './chemistry/MechanismSvgGallery';

export interface MatrixViewProps {
  readonly matrices: ReadonlyArray<ComparisonMatrix>;
  readonly initialMatrixId?: string | null;
}

const ACCENT_HEADER_CLASSES: Record<string, string> = {
  primary: 'bg-forest/10 text-forest border-b-forest/40',
  info: 'bg-prussian/10 text-prussian border-b-prussian/40',
  warning: 'bg-ochre/10 text-ochre border-b-ochre/40',
  danger: 'bg-terracotta/10 text-terracotta border-b-terracotta/40',
};

const MATRIX_ILLUSTRATIONS: Record<string, { componentId: string; label: string }[]> = {
  'mat-haloalkane-sn-e': [
    { componentId: 'sn-polar-cx-attack', label: '极性 C-X 键亲核进攻方向与离去示意' },
  ],
  'mat-aromatic-directing': [
    { componentId: 'benzene-electrophilic-resonance', label: '苯环亲电取代 σ-络合物形成过程' },
  ],
  'mat-stereochemistry': [
    { componentId: 'ethane-newman', label: '乙烷交叉式 vs 重叠式 Newman 投影' },
    { componentId: 'cyclohexane-chair', label: '环己烷椅式构象直立键(a)与平伏键(e)' },
    { componentId: 'fischer-dl-glucose', label: 'Fischer 投影与 D/L 相对构型判定' },
  ],
};

export const MatrixView: React.FC<Readonly<MatrixViewProps>> = ({
  matrices,
  initialMatrixId,
}) => {
  const [selectedId, setSelectedId] = useState<string>(() => initialMatrixId ?? matrices[0]?.id ?? '');

  useEffect(() => {
    if (initialMatrixId && matrices.some((m) => m.id === initialMatrixId)) {
      setSelectedId(initialMatrixId);
    }
  }, [initialMatrixId, matrices]);

  const activeMatrix = matrices.find((m) => m.id === selectedId) ?? matrices[0];

  if (!activeMatrix) {
    return (
      <div className="rounded-lg border border-hairline bg-ivory p-8 text-center text-graphite">
        暂无对比矩阵数据
      </div>
    );
  }

  const illustrations = MATRIX_ILLUSTRATIONS[activeMatrix.id] ?? [];

  return (
    <div className="space-y-5 animate-reveal">
      {/* Topic Selector */}
      <section className="rounded-lg border border-hairline bg-ivory p-4 shadow-paper">
        <div className="flex items-center gap-2 text-xs font-semibold text-graphite mb-3">
          <Table2 className="h-4 w-4 text-forest" strokeWidth={1.75} />
          <span>高频易混机理与规律横向对比矩阵</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {matrices.map((mat) => {
            const isSelected = mat.id === activeMatrix.id;
            return (
              <button
                key={mat.id}
                type="button"
                onClick={() => setSelectedId(mat.id)}
                className={`rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors min-h-[40px] ${
                  isSelected
                    ? 'border-forest bg-forest text-ivory shadow-paper'
                    : 'border-hairline bg-paper text-ink hover:border-forest/50'
                }`}
              >
                {mat.title}
              </button>
            );
          })}
        </div>
      </section>

      {/* Matrix Table Card */}
      <section className="rounded-lg border border-hairline bg-ivory p-5 shadow-paper">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">{activeMatrix.title}</h2>
            <p className="mt-1 text-sm text-graphite">{activeMatrix.subtitle}</p>
          </div>
          <span className="rounded bg-sand px-2.5 py-1 font-mono text-xs text-graphite tabular-nums">
            关联章节：{activeMatrix.relatedChapterIds.join(', ').toUpperCase()}
          </span>
        </div>

        <div className="overflow-x-auto rounded-md border border-hairline">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-sand/70">
                <th className="sticky left-0 z-10 w-[160px] border-r border-hairline bg-sand px-4 py-3 font-semibold text-ink">
                  对比维度
                </th>
                {activeMatrix.columns.map((col) => (
                  <th
                    key={col.key}
                    className={`border-b-2 px-4 py-3 font-semibold ${
                      ACCENT_HEADER_CLASSES[col.accent ?? 'primary'] ?? 'text-ink border-b-hairline'
                    }`}
                  >
                    <ChemFormula text={col.label} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {activeMatrix.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-paper/60 transition-colors">
                  <td className="sticky left-0 z-10 border-r border-hairline bg-ivory px-4 py-3 font-semibold text-ink align-top">
                    {row.dimension}
                  </td>
                  {activeMatrix.columns.map((col) => (
                    <td key={col.key} className="px-4 py-3 text-ink/95 leading-relaxed align-top">
                      <ChemFormula text={row.cells[col.key] ?? '—'} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Key Takeaways */}
        <div className="mt-5 rounded-md border border-forest/25 bg-paper p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-forest">
            <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
            <span>课件核心应试结论</span>
          </div>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink">
            {activeMatrix.keyTakeaways.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                <span>
                  <ChemFormula text={tip} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Accompanying SVG Diagrams if applicable */}
        {illustrations.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {illustrations.map((ill) => (
              <div
                key={ill.componentId}
                className="flex flex-col items-center rounded-md border border-hairline bg-paper p-4"
              >
                <MechanismSvgGallery componentId={ill.componentId} label={ill.label} />
                <p className="mt-2 text-xs font-medium text-graphite">{ill.label}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
