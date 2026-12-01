import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Layers,
  PenTool,
} from 'lucide-react';
import type { ChapterData, ClozeHighlight } from '../types/chemistry';
import { ChemFormula } from './chemistry/ChemFormula';
import { StructureRenderer } from './chemistry/StructureRenderer';

export interface ChapterStudyViewProps {
  readonly chapter: ChapterData;
  readonly onGoToFlashcards: () => void;
  readonly onGoToQuiz: () => void;
}

interface ClozeTextProps {
  readonly text: string;
  readonly highlights: ReadonlyArray<ClozeHighlight>;
  readonly clozeMode: boolean;
  readonly revealAll: boolean;
  readonly revealedKeys: Record<string, boolean>;
  readonly onToggleKey: (key: string) => void;
  readonly keyPrefix: string;
}

const ClozeText: React.FC<Readonly<ClozeTextProps>> = ({
  text,
  highlights,
  clozeMode,
  revealAll,
  revealedKeys,
  onToggleKey,
  keyPrefix,
}) => {
  const segments = useMemo(() => {
    if (!clozeMode || highlights.length === 0) {
      return [{ type: 'plain' as const, content: text }];
    }

    const activePhrases = highlights
      .map((h) => h.phrase)
      .filter((p) => p && text.includes(p))
      .sort((a, b) => b.length - a.length);

    if (activePhrases.length === 0) {
      return [{ type: 'plain' as const, content: text }];
    }

    const escaped = activePhrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'g');
    const parts = text.split(regex);
    return parts
      .filter((p) => p.length > 0)
      .map((part) => {
        const matched = highlights.find((h) => h.phrase === part);
        return matched
          ? { type: 'cloze' as const, content: part, hint: matched.hint }
          : { type: 'plain' as const, content: part };
      });
  }, [text, highlights, clozeMode]);

  return (
    <span>
      {segments.map((seg, idx) => {
        if (seg.type === 'plain') {
          return <ChemFormula key={`${keyPrefix}-p-${idx}`} text={seg.content} />;
        }
        const slotKey = `${keyPrefix}-c-${idx}-${seg.content}`;
        const isRevealed = revealAll || Boolean(revealedKeys[slotKey]);
        return (
          <button
            key={slotKey}
            type="button"
            onClick={() => onToggleKey(slotKey)}
            title={seg.hint ? `提示：${seg.hint}` : '点击切换显示/遮罩'}
            className={`mx-0.5 inline-flex items-center rounded px-1.5 py-0.5 text-left transition-all ${
              isRevealed
                ? 'border border-forest/35 bg-forest/10 text-forest font-medium'
                : 'border border-dashed border-prussian/60 bg-sand text-transparent select-none hover:border-prussian'
            }`}
          >
            <span className={isRevealed ? '' : 'opacity-0'}>{seg.content}</span>
            {!isRevealed && (
              <span className=" -ml-full pointer-events-none text-[11px] font-medium text-prussian">
                [{seg.hint ?? '点击回忆'}]
              </span>
            )}
          </button>
        );
      })}
    </span>
  );
};

export const ChapterStudyView: React.FC<Readonly<ChapterStudyViewProps>> = ({
  chapter,
  onGoToFlashcards,
  onGoToQuiz,
}) => {
  const [clozeMode, setClozeMode] = useState(false);
  const [revealAll, setRevealAll] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [openExamples, setOpenExamples] = useState<Record<string, boolean>>({});

  const toggleKey = (key: string) => {
    setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleExample = (id: string) => {
    setOpenExamples((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 animate-reveal">
      {/* Chapter Header & Controls */}
      <section className="rounded-lg border border-hairline bg-ivory p-5 shadow-paper sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-graphite">
              <span className="rounded border border-hairline bg-sand px-2 py-0.5 font-mono font-semibold text-prussian tabular-nums">
                {chapter.chapterNumber === 0 ? 'CH.00' : `CH.${chapter.chapterNumber}`}
              </span>
              <span className="font-mono tabular-nums">共 {chapter.totalPages} 页课件</span>
              <span className="text-hairline">|</span>
              <span className="truncate max-w-[260px] sm:max-w-md" title={chapter.sourceFile}>
                来源：{chapter.sourceFile}
              </span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
              {chapter.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-md border border-hairline bg-sand/70 p-0.5">
              <button
                type="button"
                onClick={() => {
                  setClozeMode(false);
                  setRevealAll(false);
                }}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors min-h-[36px] ${
                  !clozeMode ? 'bg-ivory text-forest shadow-paper' : 'text-graphite hover:text-ink'
                }`}
              >
                精读模式
              </button>
              <button
                type="button"
                onClick={() => {
                  setClozeMode(true);
                  setRevealAll(false);
                  setRevealedKeys({});
                }}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors min-h-[36px] ${
                  clozeMode ? 'bg-ivory text-prussian shadow-paper' : 'text-graphite hover:text-ink'
                }`}
              >
                背诵高亮遮罩
              </button>
            </div>

            {clozeMode && (
              <button
                type="button"
                onClick={() => setRevealAll((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-ink hover:border-forest min-h-[38px]"
              >
                {revealAll ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>全部遮罩</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>显示全部</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* High-frequency exam summary */}
        <div className="mt-5 rounded-md border border-forest/20 bg-paper p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-forest">
            <BookOpen className="h-4 w-4" strokeWidth={1.75} />
            <span>期末高频考点提要</span>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-ink">
            {chapter.highFreqSummary.map((line, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                <span>
                  <ChemFormula text={line} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sections & Knowledge Points */}
      <div className="space-y-5">
        {chapter.sections.map((section) => (
          <section key={section.id} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-2">
              <h3 className="font-serif text-lg font-bold text-ink">{section.title}</h3>
              <span className="font-mono text-xs text-graphite tabular-nums">
                课件页码 P.{section.sourcePages[0]}–{section.sourcePages[section.sourcePages.length - 1]}
              </span>
            </div>
            {section.overview && (
              <p className="text-sm text-graphite leading-relaxed">{section.overview}</p>
            )}

            <div className="space-y-4">
              {section.points.map((kp) => (
                <article
                  key={kp.id}
                  className="rounded-lg border border-hairline bg-ivory p-5 shadow-paper"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="text-base font-bold text-ink">{kp.title}</h4>
                    <div className="flex items-center gap-2">
                      {kp.examFrequency === 'high' && (
                        <span className="rounded border border-terracotta/30 bg-terracotta/10 px-2 py-0.5 text-[11px] font-medium text-terracotta">
                          高频考点
                        </span>
                      )}
                      <span className="rounded bg-sand px-2 py-0.5 font-mono text-[11px] text-graphite tabular-nums">
                        P.{kp.sourcePages.join(', ')}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-graphite">
                    <ClozeText
                      text={kp.summary}
                      highlights={kp.highlights}
                      clozeMode={clozeMode}
                      revealAll={revealAll}
                      revealedKeys={revealedKeys}
                      onToggleKey={toggleKey}
                      keyPrefix={`${kp.id}-sum`}
                    />
                  </p>

                  <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-ink">
                    {kp.keyRules.map((rule, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 font-mono text-xs font-semibold text-prussian tabular-nums">
                          •
                        </span>
                        <div className="flex-1">
                          <ClozeText
                            text={rule}
                            highlights={kp.highlights}
                            clozeMode={clozeMode}
                            revealAll={revealAll}
                            revealedKeys={revealedKeys}
                            onToggleKey={toggleKey}
                            keyPrefix={`${kp.id}-r-${rIdx}`}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>

                  {kp.structures && kp.structures.length > 0 && (
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {kp.structures.map((asset, sIdx) => (
                        <StructureRenderer key={`${kp.id}-st-${sIdx}`} asset={asset} compact />
                      ))}
                    </div>
                  )}

                  {kp.courseExamples && kp.courseExamples.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {kp.courseExamples.map((ex, eIdx) => {
                        const exKey = `${kp.id}-ex-${eIdx}`;
                        const isOpen = Boolean(openExamples[exKey]);
                        return (
                          <div
                            key={exKey}
                            className="rounded-md border border-hairline bg-paper/75"
                          >
                            <button
                              type="button"
                              onClick={() => toggleExample(exKey)}
                              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold text-prussian hover:bg-sand/40"
                            >
                              <span>
                                课件原例：{ex.title}（P.{ex.sourcePage}）
                              </span>
                              {isOpen ? (
                                <ChevronUp className="h-4 w-4" strokeWidth={1.75} />
                              ) : (
                                <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
                              )}
                            </button>
                            {isOpen && (
                              <div className="border-t border-hairline px-3.5 py-3 text-sm space-y-2">
                                <p className="font-medium text-ink">
                                  <ChemFormula text={ex.prompt} />
                                </p>
                                <p className="rounded bg-ivory px-3 py-2 text-forest border border-forest/20">
                                  <span className="font-semibold">参考解答：</span>
                                  <ChemFormula text={ex.answer} />
                                </p>
                                {ex.structures && ex.structures.length > 0 && (
                                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1">
                                    {ex.structures.map((st, idx) => (
                                      <StructureRenderer key={idx} asset={st} compact />
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Chapter Bottom Action Bar */}
      <section className="flex flex-col gap-3 rounded-lg border border-hairline bg-sand/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-ink">
          <span className="font-semibold">本章练习资源：</span>
          <span className="text-graphite tabular-nums">
            {chapter.reactions.length} 张反应闪卡 · {chapter.quizzes.length} 道课件衍生习题
          </span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {chapter.reactions.length > 0 && (
            <button
              type="button"
              onClick={onGoToFlashcards}
              className="inline-flex items-center gap-1.5 rounded-md bg-forest px-4 py-2 text-sm font-medium text-ivory hover:bg-forest/90 active:translate-y-[1px] transition-all min-h-[42px]"
            >
              <Layers className="h-4 w-4" strokeWidth={1.75} />
              <span>练习本章反应闪卡</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
          {chapter.quizzes.length > 0 && (
            <button
              type="button"
              onClick={onGoToQuiz}
              className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-ivory px-4 py-2 text-sm font-medium text-ink hover:border-forest hover:text-forest transition-colors min-h-[42px]"
            >
              <PenTool className="h-4 w-4" strokeWidth={1.75} />
              <span>进入本章自测</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
