import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { SearchResultItem } from '../hooks/useGlobalSearch';

export interface SearchModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly query: string;
  readonly onQueryChange: (q: string) => void;
  readonly results: ReadonlyArray<SearchResultItem>;
  readonly onSelectResult: (item: SearchResultItem) => void;
}

const QUICK_TERMS = ['查依采夫', 'AgNO3', 'FeCl3', '羟醛缩合', '马氏规则', '手性', '等电点', '斐林'];

export const SearchModal: React.FC<Readonly<SearchModalProps>> = ({
  open,
  onClose,
  query,
  onQueryChange,
  results,
  onSelectResult,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown' && results.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp' && results.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      onSelectResult(results[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/35 px-4 pt-16 sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="全局检索反应、试剂与考点"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-hairline bg-ivory shadow-paper-lg"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4 py-3">
          <Search className="h-4 w-4 text-graphite shrink-0" strokeWidth={1.75} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              onQueryChange(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="输入反应名、试剂（如 AgNO3、KOH）、官能团或章节关键词..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-graphite/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-graphite hover:bg-sand hover:text-ink"
            aria-label="关闭搜索"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="p-2">
              <p className="text-xs font-medium text-graphite mb-2.5">高频复习词快捷检索</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => onQueryChange(term)}
                    className="rounded-md border border-hairline bg-paper px-2.5 py-1.5 text-xs text-ink hover:border-forest hover:text-forest transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-graphite">
              未在当前 13 份课件提炼库中找到“{query}”相关条目
            </div>
          ) : (
            <ul className="space-y-1.5">
              {results.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectResult(item)}
                    className={`flex w-full items-start justify-between gap-3 rounded-md border px-3 py-2.5 text-left transition-colors ${
                      idx === activeIndex
                        ? 'border-forest/50 bg-paper'
                        : 'border-transparent hover:border-hairline hover:bg-paper/60'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-sand px-1.5 py-0.5 text-[11px] font-medium text-prussian">
                          {item.categoryLabel}
                        </span>
                        {item.sourcePages.length > 0 && (
                          <span className="font-mono text-[10px] text-graphite tabular-nums">
                            P.{item.sourcePages.slice(0, 3).join(',')}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 truncate text-sm font-semibold text-ink">{item.title}</div>
                      <div className="mt-0.5 line-clamp-2 text-xs text-graphite">{item.snippet}</div>
                    </div>
                    <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-graphite" strokeWidth={1.75} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
