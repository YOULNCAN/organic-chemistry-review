import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  HelpCircle,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import type { CardMasteryState, ChapterData, ReactionCard } from '../types/chemistry';
import { ChemFormula } from './chemistry/ChemFormula';
import { StructureRenderer } from './chemistry/StructureRenderer';

export type MaskMode = 'product' | 'reagent' | 'both';

export interface FlashcardViewProps {
  readonly activeChapter: ChapterData;
  readonly allReactions: ReadonlyArray<ReactionCard>;
  readonly cardMastery: Record<string, CardMasteryState>;
  readonly onSetMastery: (reactionId: string, state: CardMasteryState) => void;
  readonly initialReactionId?: string | null;
}

export const FlashcardView: React.FC<Readonly<FlashcardViewProps>> = ({
  activeChapter,
  allReactions,
  cardMastery,
  onSetMastery,
  initialReactionId,
}) => {
  const [scope, setScope] = useState<'chapter' | 'all'>(() =>
    activeChapter.reactions.length > 0 ? 'chapter' : 'all',
  );
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [maskMode, setMaskMode] = useState<MaskMode>('product');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sync scope when chapter changes if current chapter has reactions
  useEffect(() => {
    if (scope === 'chapter' && activeChapter.reactions.length === 0) {
      setScope('all');
    }
    setCurrentIndex(0);
    setRevealed(false);
  }, [activeChapter.id, activeChapter.reactions.length, scope]);

  const deck = useMemo(() => {
    const base = scope === 'chapter' ? activeChapter.reactions : allReactions;
    const filtered = onlyUnmastered
      ? base.filter((r) => cardMastery[r.id] !== 'mastered')
      : [...base];

    if (shuffleSeed === 0) return filtered;
    const copy = [...filtered];
    let s = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [scope, activeChapter.reactions, allReactions, onlyUnmastered, cardMastery, shuffleSeed]);

  useEffect(() => {
    if (initialReactionId) {
      const idxInAll = allReactions.findIndex((r) => r.id === initialReactionId);
      if (idxInAll >= 0) {
        const inChap = activeChapter.reactions.findIndex((r) => r.id === initialReactionId);
        if (inChap >= 0) {
          setScope('chapter');
          setCurrentIndex(inChap);
        } else {
          setScope('all');
          setCurrentIndex(idxInAll);
        }
        setOnlyUnmastered(false);
        setRevealed(true);
      }
    }
  }, [initialReactionId, allReactions, activeChapter.reactions]);

  const safeIndex = deck.length > 0 ? Math.min(currentIndex, deck.length - 1) : 0;
  const currentCard = deck[safeIndex];

  const stats = useMemo(() => {
    const base = scope === 'chapter' ? activeChapter.reactions : allReactions;
    let mastered = 0;
    let fuzzy = 0;
    let unseen = 0;
    for (const r of base) {
      const st = cardMastery[r.id] ?? 'unseen';
      if (st === 'mastered') mastered += 1;
      else if (st === 'fuzzy') fuzzy += 1;
      else unseen += 1;
    }
    return { total: base.length, mastered, fuzzy, unseen };
  }, [scope, activeChapter.reactions, allReactions, cardMastery]);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
    setRevealed(false);
  }, [deck.length]);

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % deck.length);
    setRevealed(false);
  }, [deck.length]);

  const handleMark = useCallback(
    (state: CardMasteryState) => {
      if (!currentCard) return;
      onSetMastery(currentCard.id, state);
      if (deck.length > 1) {
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % deck.length);
          setRevealed(false);
        }, 120);
      }
    },
    [currentCard, deck.length, onSetMastery],
  );

  // Keyboard shortcuts: Space (reveal), 1/2/3 (mastery), ArrowLeft/ArrowRight
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setRevealed((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === '1') {
        handleMark('unseen');
      } else if (e.key === '2') {
        handleMark('fuzzy');
      } else if (e.key === '3') {
        handleMark('mastered');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, handleMark]);

  const hideReagent = !revealed && (maskMode === 'reagent' || maskMode === 'both');
  const hideProduct = !revealed && (maskMode === 'product' || maskMode === 'both');

  const masteryStatus = currentCard ? cardMastery[currentCard.id] ?? 'unseen' : 'unseen';

  return (
    <div className="space-y-5 animate-reveal">
      {/* Toolbar */}
      <section className="flex flex-col gap-3 rounded-lg border border-hairline bg-ivory p-4 shadow-paper lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-md border border-hairline bg-sand/70 p-0.5">
            <button
              type="button"
              disabled={activeChapter.reactions.length === 0}
              onClick={() => {
                setScope('chapter');
                setCurrentIndex(0);
                setRevealed(false);
              }}
              className={`rounded px-3 py-1.5 text-xs font-medium min-h-[36px] disabled:opacity-45 ${
                scope === 'chapter' ? 'bg-ivory text-forest shadow-paper' : 'text-graphite'
              }`}
            >
              当前章 ({activeChapter.reactions.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setScope('all');
                setCurrentIndex(0);
                setRevealed(false);
              }}
              className={`rounded px-3 py-1.5 text-xs font-medium min-h-[36px] ${
                scope === 'all' ? 'bg-ivory text-forest shadow-paper' : 'text-graphite'
              }`}
            >
              跨章节抽背 ({allReactions.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setOnlyUnmastered((prev) => !prev);
              setCurrentIndex(0);
              setRevealed(false);
            }}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium min-h-[38px] transition-colors ${
              onlyUnmastered
                ? 'border-ochre bg-ochre/10 text-ochre'
                : 'border-hairline bg-paper text-graphite hover:text-ink'
            }`}
          >
            {onlyUnmastered ? '仅看未掌握/模糊 ✓' : '只看未掌握'}
          </button>

          <button
            type="button"
            onClick={() => {
              setShuffleSeed(Date.now());
              setCurrentIndex(0);
              setRevealed(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-ink hover:border-forest min-h-[38px]"
          >
            <Shuffle className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>乱序洗牌</span>
          </button>
        </div>

        {/* Mask Mode Switcher */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-graphite mr-1">遮罩模式：</span>
          {(
            [
              { id: 'product', label: '遮产物' },
              { id: 'reagent', label: '遮反应条件' },
              { id: 'both', label: '全遮仅留底物' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMaskMode(m.id);
                setRevealed(false);
              }}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-medium min-h-[36px] transition-colors ${
                maskMode === m.id
                  ? 'border-prussian bg-prussian text-ivory'
                  : 'border-hairline bg-paper text-graphite hover:text-ink'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </section>

      {/* Telemetry Progress Strip */}
      <section className="rounded-lg border border-hairline bg-ivory px-4 py-3 shadow-paper">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <span className="text-forest font-semibold">已掌握 {stats.mastered}</span>
            <span className="text-ochre font-semibold">模糊待巩固 {stats.fuzzy}</span>
            <span className="text-graphite">未学习 {stats.unseen}</span>
          </div>
          <span className="font-mono text-xs font-semibold text-ink tabular-nums">
            {deck.length > 0 ? `${safeIndex + 1} / ${deck.length}` : '0 / 0'}
          </span>
        </div>
        <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-sand">
          {stats.total > 0 && (
            <>
              <div
                className="bg-forest transition-all"
                style={{ width: `${(stats.mastered / stats.total) * 100}%` }}
              />
              <div
                className="bg-ochre transition-all"
                style={{ width: `${(stats.fuzzy / stats.total) * 100}%` }}
              />
            </>
          )}
        </div>
      </section>

      {/* Main Flashcard Stage */}
      {!currentCard ? (
        <div className="rounded-lg border border-hairline bg-ivory p-10 text-center shadow-paper">
          <p className="font-serif text-lg font-bold text-ink">当前筛选下暂无待复习闪卡</p>
          <p className="mt-1 text-sm text-graphite">
            您已掌握本范围内全部反应，可取消“只看未掌握”或切换至“跨章节抽背”。
          </p>
          <button
            type="button"
            onClick={() => {
              setOnlyUnmastered(false);
              setScope('all');
            }}
            className="mt-4 rounded-md bg-forest px-4 py-2 text-sm font-medium text-ivory"
          >
            查看全部反应闪卡
          </button>
        </div>
      ) : (
        <article className="rounded-lg border border-hairline bg-ivory p-5 shadow-paper sm:p-7">
          {/* Card Header */}
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-hairline pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-sand px-2 py-0.5 font-mono text-[11px] font-semibold text-prussian tabular-nums">
                  {currentCard.chapterId.toUpperCase()} · P.{currentCard.sourcePages.join(',')}
                </span>
                {currentCard.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-hairline bg-paper px-2 py-0.5 text-[11px] text-graphite"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mt-2 font-serif text-xl font-bold text-ink">
                {currentCard.name}
              </h3>
            </div>

            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                masteryStatus === 'mastered'
                  ? 'bg-forest/15 text-forest'
                  : masteryStatus === 'fuzzy'
                    ? 'bg-ochre/15 text-ochre'
                    : 'bg-sand text-graphite'
              }`}
            >
              {masteryStatus === 'mastered'
                ? '已掌握'
                : masteryStatus === 'fuzzy'
                  ? '模糊待巩固'
                  : '未学习'}
            </span>
          </div>

          {/* Reaction Equation Stage */}
          <div
            onClick={() => setRevealed((prev) => !prev)}
            className="my-6 flex cursor-pointer flex-col items-center justify-center gap-5 rounded-lg border border-hairline bg-paper/70 p-4 sm:p-6 md:flex-row md:items-center md:justify-between"
            title="点击或按 Space 揭晓/隐藏答案"
          >
            {/* Substrates */}
            <div className="flex flex-1 flex-wrap items-center justify-center gap-3">
              {currentCard.substrates.map((sub, i) => (
                <StructureRenderer key={`${currentCard.id}-sub-${i}`} asset={sub} />
              ))}
            </div>

            {/* Reaction Arrow + Above/Below Conditions */}
            <div className="flex min-w-[170px] max-w-[260px] flex-col items-center justify-center px-2 text-center">
              {hideReagent ? (
                <div className="rounded-md border border-dashed border-prussian/60 bg-sand px-4 py-2.5 text-xs font-medium text-prussian">
                  试剂与条件已遮罩（点击或按 Space）
                </div>
              ) : (
                <>
                  <div className="mb-1.5 text-sm font-semibold text-prussian">
                    <ChemFormula text={currentCard.reagentsAbove} />
                  </div>
                  <div className="relative flex w-full items-center justify-center">
                    <div className="h-[2px] w-full bg-ink" />
                    <div className="h-0 w-0 border-y-[5px] border-l-[9px] border-y-transparent border-l-ink" />
                  </div>
                  {currentCard.conditionsBelow && (
                    <div className="mt-1.5 text-xs text-graphite">
                      <ChemFormula text={currentCard.conditionsBelow} />
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Products */}
            <div className="flex flex-1 flex-wrap items-center justify-center gap-3">
              {hideProduct ? (
                <div className="flex min-h-[155px] w-full max-w-[260px] flex-col items-center justify-center rounded-md border border-dashed border-forest/50 bg-sand/80 p-5 text-center">
                  <Eye className="h-5 w-5 text-forest mb-2" strokeWidth={1.75} />
                  <span className="text-sm font-semibold text-forest">产物结构已遮罩</span>
                  <span className="mt-1 text-xs text-graphite">点击卡片或按 Space 揭晓</span>
                </div>
              ) : (
                currentCard.products.map((prod, i) => (
                  <StructureRenderer key={`${currentCard.id}-prod-${i}`} asset={prod} />
                ))
              )}
            </div>
          </div>

          {/* Reveal Details Drawer */}
          {!revealed ? (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="inline-flex items-center gap-2 rounded-md border border-prussian/40 bg-prussian/10 px-5 py-2.5 text-sm font-semibold text-prussian hover:bg-prussian/15 min-h-[44px]"
              >
                <Eye className="h-4 w-4" strokeWidth={1.75} />
                <span>揭晓答案与选择性机理提示 (Space)</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3 rounded-md border border-hairline bg-paper p-4 animate-reveal">
              <div>
                <span className="text-xs font-bold text-forest">选择性与定位提示：</span>
                <p className="mt-0.5 text-sm leading-relaxed text-ink">
                  <ChemFormula text={currentCard.selectivityHint} />
                </p>
              </div>
              <div className="border-t border-hairline pt-2.5">
                <span className="text-xs font-bold text-prussian">机理要点：</span>
                <p className="mt-0.5 text-sm leading-relaxed text-graphite">
                  <ChemFormula text={currentCard.mechanismNote} />
                </p>
              </div>
              {currentCard.examTrap && (
                <div className="flex items-start gap-2 rounded border border-terracotta/30 bg-terracotta/5 p-3 text-sm text-terracotta">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <div>
                    <span className="font-bold">易错警示：</span>
                    <ChemFormula text={currentCard.examTrap} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action & Navigation Footer */}
          <div className="mt-6 flex flex-col gap-3 border-t border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-3.5 py-2 text-xs font-medium text-ink hover:border-forest min-h-[42px]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                <span>上一张</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-3.5 py-2 text-xs font-medium text-ink hover:border-forest min-h-[42px]"
              >
                <span>下一张</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleMark('unseen')}
                className="inline-flex items-center gap-1.5 rounded-md border border-terracotta/40 bg-terracotta/10 px-3.5 py-2 text-xs font-semibold text-terracotta hover:bg-terracotta/15 min-h-[42px]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>不熟 / 重置 [1]</span>
              </button>
              <button
                type="button"
                onClick={() => handleMark('fuzzy')}
                className="inline-flex items-center gap-1.5 rounded-md border border-ochre/40 bg-ochre/10 px-3.5 py-2 text-xs font-semibold text-ochre hover:bg-ochre/15 min-h-[42px]"
              >
                <HelpCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>模糊 [2]</span>
              </button>
              <button
                type="button"
                onClick={() => handleMark('mastered')}
                className="inline-flex items-center gap-1.5 rounded-md bg-forest px-4 py-2 text-xs font-semibold text-ivory hover:bg-forest/90 min-h-[42px]"
              >
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                <span>已掌握 [3]</span>
              </button>
            </div>
          </div>
        </article>
      )}
    </div>
  );
};
