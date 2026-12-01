import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, FlaskConical, Search, X } from 'lucide-react';
import type { IdentificationItem } from '../types/chemistry';
import { ChemFormula } from './chemistry/ChemFormula';

export interface IdentificationLabViewProps {
  readonly items: ReadonlyArray<IdentificationItem>;
  readonly initialQuery?: string;
}

const FILTER_CHIPS = [
  '全部',
  '沉淀',
  '褪色',
  '银镜',
  '显色',
  '气体',
  'Br2',
  'KMnO4',
  'FeCl3',
  'AgNO3',
  '斐林',
  '碘仿',
  '亚硝酸',
  '茚三酮',
];

export const IdentificationLabView: React.FC<Readonly<IdentificationLabViewProps>> = ({
  items,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || q === '全部') return items;
    return items.filter((item) => {
      const hay = [
        item.title,
        item.reagent,
        item.conditions ?? '',
        item.phenomenon,
        ...item.targetGroups,
        ...item.positiveExamples,
        ...item.negativeOrExceptions,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [items, query]);

  return (
    <div className="space-y-5 animate-reveal">
      {/* Search & Filter Header */}
      <section className="rounded-lg border border-hairline bg-ivory p-5 shadow-paper">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">高频鉴别与显色反应速查实验室</h2>
            <p className="mt-1 text-sm text-graphite">
              支持按试剂名称、实验现象（如“白色沉淀”、“银镜”、“紫红色褪去”）或目标官能团反向检索。
            </p>
          </div>
          <span className="font-mono text-xs text-graphite tabular-nums shrink-0">
            匹配 {filteredItems.length} / {items.length} 项
          </span>
        </div>

        <div className="mt-4 relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite" strokeWidth={1.75} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入现象、试剂或官能团（例如：砖红色沉淀、FeCl3、炔烃、伯仲叔醇）..."
            className="w-full rounded-md border border-hairline bg-paper py-2.5 pl-9 pr-9 text-sm text-ink placeholder:text-graphite/70 focus:border-forest focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-graphite hover:text-ink"
              aria-label="清空筛选"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {FILTER_CHIPS.map((chip) => {
            const active = (chip === '全部' && !query.trim()) || query.trim() === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip === '全部' ? '' : chip)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors min-h-[32px] ${
                  active
                    ? 'border-forest bg-forest text-ivory'
                    : 'border-hairline bg-paper text-graphite hover:border-forest/50 hover:text-ink'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </section>

      {/* Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-lg border border-hairline bg-ivory p-10 text-center text-sm text-graphite">
          未匹配到与“{query}”相关的鉴别试剂或现象，请尝试更换关键词。
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-hairline bg-ivory p-5 shadow-paper"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-prussian/10 text-prussian">
                      <FlaskConical className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <h3 className="font-serif text-base font-bold text-ink">{item.title}</h3>
                  </div>
                  <span className="rounded bg-sand px-2 py-0.5 font-mono text-[11px] text-graphite tabular-nums shrink-0">
                    {item.relatedChapterIds.join('/').toUpperCase()} · P.{item.sourcePages.join(',')}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 rounded-md border border-hairline bg-paper p-3 text-sm sm:grid-cols-2">
                  <div>
                    <span className="text-[11px] font-semibold text-prussian">核心试剂</span>
                    <div className="mt-0.5 font-semibold text-ink">
                      <ChemFormula text={item.reagent} />
                    </div>
                    {item.conditions && (
                      <div className="text-xs text-graphite mt-0.5">条件：{item.conditions}</div>
                    )}
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-forest">特征现象</span>
                    <div className="mt-0.5 text-ink leading-snug">
                      <ChemFormula text={item.phenomenon} />
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.targetGroups.map((tg) => (
                    <span
                      key={tg}
                      className="rounded border border-hairline bg-sand/70 px-2 py-0.5 text-[11px] font-medium text-ink"
                    >
                      {tg}
                    </span>
                  ))}
                </div>

                <div className="mt-3 space-y-2 text-xs leading-relaxed">
                  <div className="flex items-start gap-1.5 text-forest">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                    <div>
                      <span className="font-semibold">阳性代表：</span>
                      <span className="text-ink">
                        <ChemFormula text={item.positiveExamples.join('；')} />
                      </span>
                    </div>
                  </div>
                  {item.negativeOrExceptions.length > 0 && (
                    <div className="flex items-start gap-1.5 text-terracotta">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                      <div>
                        <span className="font-semibold">阴性对照/例外：</span>
                        <span className="text-ink">
                          <ChemFormula text={item.negativeOrExceptions.join('；')} />
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
