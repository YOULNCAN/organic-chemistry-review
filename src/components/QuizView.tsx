import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Trash2,
  XCircle,
} from 'lucide-react';
import type {
  ChapterData,
  ChapterQuizStats,
  MistakeRecord,
  QuizQuestion,
} from '../types/chemistry';
import { ChemFormula } from './chemistry/ChemFormula';
import { StructureRenderer } from './chemistry/StructureRenderer';

export interface QuizViewProps {
  readonly activeChapter: ChapterData;
  readonly allQuestions: ReadonlyArray<QuizQuestion>;
  readonly mistakes: Record<string, MistakeRecord>;
  readonly chapterQuizStats: Record<string, ChapterQuizStats>;
  readonly onRecordAnswer: (
    questionId: string,
    chapterId: string,
    selectedOptionId: string,
    isCorrect: boolean,
  ) => void;
  readonly onToggleMistakeResolved: (questionId: string) => void;
  readonly onRemoveMistake: (questionId: string) => void;
  readonly onJumpToReaction: (reactionId: string) => void;
  readonly onJumpToChapter: (chapterId: string) => void;
  readonly initialQuestionId?: string | null;
}

const TYPE_LABELS: Record<QuizQuestion['type'], string> = {
  nomenclature: 'IUPAC 命名与结构',
  'product-reagent': '试剂与产物推导',
  identification: '鉴别与现象判断',
  'mechanism-comparison': '机理与规律对比',
};

export const QuizView: React.FC<Readonly<QuizViewProps>> = ({
  activeChapter,
  allQuestions,
  mistakes,
  chapterQuizStats,
  onRecordAnswer,
  onToggleMistakeResolved,
  onRemoveMistake,
  onJumpToReaction,
  onJumpToChapter,
  initialQuestionId,
}) => {
  const [mode, setMode] = useState<'chapter' | 'all' | 'mistakes'>(() =>
    activeChapter.quizzes.length > 0 ? 'chapter' : 'all',
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const unresolvedMistakeIds = useMemo(
    () =>
      Object.values(mistakes)
        .filter((m) => !m.resolved)
        .map((m) => m.questionId),
    [mistakes],
  );

  const allMistakeRecords = useMemo(() => Object.values(mistakes), [mistakes]);

  const queue = useMemo(() => {
    if (mode === 'chapter') return activeChapter.quizzes;
    if (mode === 'mistakes') {
      const targetIds = new Set(
        unresolvedMistakeIds.length > 0
          ? unresolvedMistakeIds
          : allMistakeRecords.map((m) => m.questionId),
      );
      return allQuestions.filter((q) => targetIds.has(q.id));
    }
    return allQuestions;
  }, [mode, activeChapter.quizzes, allQuestions, unresolvedMistakeIds, allMistakeRecords]);

  useEffect(() => {
    if (initialQuestionId) {
      const idx = allQuestions.findIndex((q) => q.id === initialQuestionId);
      if (idx >= 0) {
        const inChap = activeChapter.quizzes.findIndex((q) => q.id === initialQuestionId);
        if (inChap >= 0) {
          setMode('chapter');
          setCurrentIdx(inChap);
        } else {
          setMode('all');
          setCurrentIdx(idx);
        }
        setSelectedOption(null);
        setSubmitted(false);
      }
    }
  }, [initialQuestionId, allQuestions, activeChapter.quizzes]);

  useEffect(() => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
  }, [activeChapter.id, mode]);

  const safeIdx = queue.length > 0 ? Math.min(currentIdx, queue.length - 1) : 0;
  const question = queue[safeIdx];

  const chapStat = chapterQuizStats[activeChapter.id] ?? { attempted: 0, correct: 0 };
  const chapAccuracy =
    chapStat.attempted > 0 ? Math.round((chapStat.correct / chapStat.attempted) * 100) : null;

  const handleSubmit = () => {
    if (!question || !selectedOption || submitted) return;
    const isCorrect = selectedOption === question.correctOptionId;
    setSubmitted(true);
    onRecordAnswer(question.id, question.chapterId, selectedOption, isCorrect);
  };

  const handleNext = () => {
    if (queue.length === 0) return;
    setCurrentIdx((prev) => (prev + 1) % queue.length);
    setSelectedOption(null);
    setSubmitted(false);
  };

  const handlePrev = () => {
    if (queue.length === 0) return;
    setCurrentIdx((prev) => (prev - 1 + queue.length) % queue.length);
    setSelectedOption(null);
    setSubmitted(false);
  };

  return (
    <div className="space-y-5 animate-reveal">
      {/* Mode & Stats Header */}
      <section className="flex flex-col gap-3 rounded-lg border border-hairline bg-ivory p-4 shadow-paper sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={activeChapter.quizzes.length === 0}
            onClick={() => setMode('chapter')}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium min-h-[38px] disabled:opacity-45 ${
              mode === 'chapter'
                ? 'border-forest bg-forest text-ivory'
                : 'border-hairline bg-paper text-ink hover:border-forest/50'
            }`}
          >
            本章练习 ({activeChapter.quizzes.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('all')}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium min-h-[38px] ${
              mode === 'all'
                ? 'border-forest bg-forest text-ivory'
                : 'border-hairline bg-paper text-ink hover:border-forest/50'
            }`}
          >
            全书综合刷题 ({allQuestions.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('mistakes')}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium min-h-[38px] ${
              mode === 'mistakes'
                ? 'border-terracotta bg-terracotta text-ivory'
                : 'border-hairline bg-paper text-terracotta hover:border-terracotta'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>错题本重练 ({unresolvedMistakeIds.length} 未攻克)</span>
          </button>
        </div>

        <div className="text-xs text-graphite tabular-nums">
          本章累计正确率：
          <span className="font-mono font-semibold text-ink">
            {chapAccuracy !== null ? `${chapAccuracy}% (${chapStat.correct}/${chapStat.attempted})` : '暂无作答'}
          </span>
        </div>
      </section>

      {/* Main Question Stage */}
      {!question ? (
        <div className="rounded-lg border border-hairline bg-ivory p-10 text-center shadow-paper">
          <p className="font-serif text-lg font-bold text-ink">
            {mode === 'mistakes' ? '错题本当前为空' : '当前章节暂无习题'}
          </p>
          <p className="mt-1 text-sm text-graphite">
            {mode === 'mistakes'
              ? '刷题中答错的题目会自动收录于此，当前保持全对状态。'
              : '请切换至“全书综合刷题”练习全部课件衍生题。'}
          </p>
          <button
            type="button"
            onClick={() => setMode('all')}
            className="mt-4 rounded-md bg-forest px-4 py-2 text-sm font-medium text-ivory"
          >
            进入全书综合刷题
          </button>
        </div>
      ) : (
        <article className="rounded-lg border border-hairline bg-ivory p-5 shadow-paper sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-sand px-2 py-0.5 font-mono text-xs font-semibold text-prussian tabular-nums">
                {question.chapterId.toUpperCase()} · P.{question.sourcePages.join(',')}
              </span>
              <span className="rounded border border-hairline bg-paper px-2 py-0.5 text-xs text-graphite">
                {TYPE_LABELS[question.type]}
              </span>
              {mistakes[question.id] && (
                <span className="rounded bg-terracotta/10 px-2 py-0.5 text-xs font-medium text-terracotta tabular-nums">
                  历史错 {mistakes[question.id].wrongCount} 次
                </span>
              )}
            </div>
            <span className="font-mono text-xs font-semibold text-ink tabular-nums">
              {safeIdx + 1} / {queue.length}
            </span>
          </div>

          <h3 className="mt-4 text-base font-bold leading-relaxed text-ink sm:text-lg">
            <ChemFormula text={question.stem} />
          </h3>

          {question.stemStructures && question.stemStructures.length > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {question.stemStructures.map((st, idx) => (
                <StructureRenderer key={idx} asset={st} compact />
              ))}
            </div>
          )}

          {/* Options */}
          <div className="mt-5 space-y-2.5">
            {question.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              const isCorrectOpt = opt.id === question.correctOptionId;

              let borderStyle = 'border-hairline bg-paper hover:border-forest/50';
              if (submitted) {
                if (isCorrectOpt) {
                  borderStyle = 'border-forest bg-forest/10';
                } else if (isSelected && !isCorrectOpt) {
                  borderStyle = 'border-terracotta bg-terracotta/10';
                }
              } else if (isSelected) {
                borderStyle = 'border-prussian bg-prussian/10';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelectedOption(opt.id)}
                  className={`flex w-full items-start gap-3 rounded-md border p-3.5 text-left transition-colors min-h-[48px] ${borderStyle}`}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-hairline bg-ivory font-mono text-xs font-bold text-ink">
                    {opt.id}
                  </span>
                  <div className="flex-1 space-y-2">
                    <div className="text-sm font-medium text-ink">
                      <ChemFormula text={opt.text} />
                    </div>
                    {opt.structure && (
                      <div className="max-w-[230px]">
                        <StructureRenderer asset={opt.structure} compact showCaption={false} />
                      </div>
                    )}
                  </div>
                  {submitted && isCorrectOpt && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" strokeWidth={2} />
                  )}
                  {submitted && isSelected && !isCorrectOpt && (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" strokeWidth={2} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Submit or Feedback Banner */}
          {!submitted ? (
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                disabled={!selectedOption}
                onClick={handleSubmit}
                className="rounded-md bg-forest px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-forest/90 disabled:opacity-40 min-h-[44px]"
              >
                提交答案并核对课件解析
              </button>
            </div>
          ) : (
            <div
              className={`mt-5 rounded-md border p-4 animate-reveal ${
                selectedOption === question.correctOptionId
                  ? 'border-forest/35 bg-forest/5'
                  : 'border-terracotta/35 bg-terracotta/5'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-sm font-bold ${
                    selectedOption === question.correctOptionId ? 'text-forest' : 'text-terracotta'
                  }`}
                >
                  {selectedOption === question.correctOptionId
                    ? '回答正确'
                    : `回答有误 · 正确答案：${question.correctOptionId}（已自动记入错题本）`}
                </span>
                <button
                  type="button"
                  onClick={() => onJumpToChapter(question.chapterId)}
                  className="text-xs font-medium text-prussian underline underline-offset-2"
                >
                  回到对应章节精要
                </button>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                <ChemFormula text={question.explanation} />
              </p>
              {question.relatedReactionId && (
                <button
                  type="button"
                  onClick={() => onJumpToReaction(question.relatedReactionId!)}
                  className="mt-3 inline-flex items-center gap-1.5 rounded border border-prussian/40 bg-ivory px-3 py-1.5 text-xs font-medium text-prussian hover:bg-sand/40"
                >
                  <Layers className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>跳转到关联反应闪卡巩固</span>
                </button>
              )}
            </div>
          )}

          {/* Bottom Nav */}
          <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-3.5 py-2 text-xs font-medium text-ink hover:border-forest min-h-[40px]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              <span>上一题</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-3.5 py-2 text-xs font-medium text-ink hover:border-forest min-h-[40px]"
            >
              <span>下一题</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </article>
      )}

      {/* Mistake Book Overview List */}
      {allMistakeRecords.length > 0 && (
        <section className="rounded-lg border border-hairline bg-ivory p-5 shadow-paper">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif text-base font-bold text-ink">
              错题本档案（共 {allMistakeRecords.length} 条）
            </h3>
            <span className="text-xs text-graphite">刷新页面自动通过 localStorage 保留</span>
          </div>
          <div className="divide-y divide-hairline">
            {allMistakeRecords.map((rec) => {
              const q = allQuestions.find((item) => item.id === rec.questionId);
              if (!q) return null;
              return (
                <div
                  key={rec.questionId}
                  className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-prussian">
                        {rec.chapterId.toUpperCase()}
                      </span>
                      <span className="text-terracotta tabular-nums">错 {rec.wrongCount} 次</span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] ${
                          rec.resolved ? 'bg-forest/10 text-forest' : 'bg-ochre/15 text-ochre'
                        }`}
                      >
                        {rec.resolved ? '已攻克' : '待重练'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('all');
                        const idx = allQuestions.findIndex((x) => x.id === q.id);
                        if (idx >= 0) setCurrentIdx(idx);
                        setSelectedOption(null);
                        setSubmitted(false);
                      }}
                      className="mt-1 block truncate text-left text-sm font-medium text-ink hover:text-forest"
                    >
                      {q.stem}
                    </button>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleMistakeResolved(rec.questionId)}
                      className="rounded border border-hairline bg-paper px-2.5 py-1 text-xs text-ink hover:border-forest"
                    >
                      {rec.resolved ? '标为待重练' : '标为已攻克'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveMistake(rec.questionId)}
                      className="rounded border border-hairline bg-paper p-1.5 text-graphite hover:text-terracotta"
                      title="移出错题本"
                      aria-label="移出错题本"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
