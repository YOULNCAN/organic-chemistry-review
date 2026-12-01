import { useCallback, useEffect, useState } from 'react';
import type {
  CardMasteryState,
  MistakeRecord,
  StudyProgressSchemaV1,
} from '../types/chemistry';

const STORAGE_KEY = 'ochem_review_progress_v1';

function createInitialProgress(): StudyProgressSchemaV1 {
  return {
    schemaVersion: 1,
    updatedAt: new Date().toISOString(),
    cardMastery: {},
    mistakes: {},
    chapterQuizStats: {},
  };
}

function loadProgressFromStorage(): StudyProgressSchemaV1 {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<StudyProgressSchemaV1>;
    if (parsed.schemaVersion !== 1 || !parsed.cardMastery || !parsed.mistakes || !parsed.chapterQuizStats) {
      return createInitialProgress();
    }
    return {
      schemaVersion: 1,
      updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      cardMastery: parsed.cardMastery,
      mistakes: parsed.mistakes,
      chapterQuizStats: parsed.chapterQuizStats,
    };
  } catch {
    return createInitialProgress();
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgressSchemaV1>(() => loadProgressFromStorage());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const setCardMastery = useCallback((reactionId: string, state: CardMasteryState) => {
    setProgress((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      cardMastery: {
        ...prev.cardMastery,
        [reactionId]: state,
      },
    }));
  }, []);

  const recordQuizAnswer = useCallback(
    (questionId: string, chapterId: string, selectedOptionId: string, isCorrect: boolean) => {
      setProgress((prev) => {
        const prevStat = prev.chapterQuizStats[chapterId] ?? { attempted: 0, correct: 0 };
        const nextStats = {
          ...prev.chapterQuizStats,
          [chapterId]: {
            attempted: prevStat.attempted + 1,
            correct: prevStat.correct + (isCorrect ? 1 : 0),
          },
        };

        const nextMistakes: Record<string, MistakeRecord> = { ...prev.mistakes };
        if (!isCorrect) {
          const existing = nextMistakes[questionId];
          nextMistakes[questionId] = {
            questionId,
            chapterId,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            lastSelectedOptionId: selectedOptionId,
            lastAttemptAt: new Date().toISOString(),
            resolved: false,
          };
        } else if (nextMistakes[questionId]) {
          nextMistakes[questionId] = {
            ...nextMistakes[questionId],
            resolved: true,
          };
        }

        return {
          ...prev,
          updatedAt: new Date().toISOString(),
          chapterQuizStats: nextStats,
          mistakes: nextMistakes,
        };
      });
    },
    [],
  );

  const toggleMistakeResolved = useCallback((questionId: string) => {
    setProgress((prev) => {
      const existing = prev.mistakes[questionId];
      if (!existing) return prev;
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        mistakes: {
          ...prev.mistakes,
          [questionId]: {
            ...existing,
            resolved: !existing.resolved,
          },
        },
      };
    });
  }, []);

  const removeMistake = useCallback((questionId: string) => {
    setProgress((prev) => {
      const next = { ...prev.mistakes };
      delete next[questionId];
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        mistakes: next,
      };
    });
  }, []);

  const exportProgressJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ochem-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [progress]);

  const importProgressJson = useCallback(async (file: File): Promise<{ ok: boolean; message: string }> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<StudyProgressSchemaV1>;
      if (
        parsed.schemaVersion !== 1 ||
        typeof parsed.cardMastery !== 'object' ||
        typeof parsed.mistakes !== 'object' ||
        typeof parsed.chapterQuizStats !== 'object'
      ) {
        return { ok: false, message: '进度备份文件格式不匹配（需要 Schema v1）' };
      }
      setProgress({
        schemaVersion: 1,
        updatedAt: new Date().toISOString(),
        cardMastery: parsed.cardMastery,
        mistakes: parsed.mistakes,
        chapterQuizStats: parsed.chapterQuizStats,
      });
      return { ok: true, message: '学习进度与错题本已导入恢复' };
    } catch {
      return { ok: false, message: 'JSON 解析失败，请确认备份文件未损坏' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(createInitialProgress());
  }, []);

  return {
    progress,
    setCardMastery,
    recordQuizAnswer,
    toggleMistakeResolved,
    removeMistake,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}
