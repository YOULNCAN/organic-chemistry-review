import { useMemo } from 'react';
import type {
  ChapterData,
  ComparisonMatrix,
  IdentificationItem,
} from '../types/chemistry';

export interface SearchResultItem {
  readonly id: string;
  readonly category: 'knowledge' | 'reaction' | 'matrix' | 'identification' | 'quiz';
  readonly categoryLabel: string;
  readonly title: string;
  readonly snippet: string;
  readonly chapterId?: string;
  readonly targetId: string;
  readonly sourcePages: number[];
}

export function useGlobalSearch(
  query: string,
  chapters: ReadonlyArray<ChapterData>,
  matrices: ReadonlyArray<ComparisonMatrix>,
  identifications: ReadonlyArray<IdentificationItem>,
): SearchResultItem[] {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const results: SearchResultItem[] = [];

    for (const ch of chapters) {
      for (const sec of ch.sections) {
        for (const kp of sec.points) {
          const hay = `${kp.title} ${kp.summary} ${kp.keyRules.join(' ')}`.toLowerCase();
          if (hay.includes(q)) {
            results.push({
              id: `kp-${kp.id}`,
              category: 'knowledge',
              categoryLabel: `${ch.chapterNumber === 0 ? '命名' : `第${ch.chapterNumber}章`} · 考点`,
              title: kp.title,
              snippet: kp.summary,
              chapterId: ch.id,
              targetId: kp.id,
              sourcePages: kp.sourcePages,
            });
          }
        }
      }

      for (const rxn of ch.reactions) {
        const hay = `${rxn.name} ${rxn.reagentsAbove} ${rxn.conditionsBelow ?? ''} ${rxn.selectivityHint} ${rxn.tags.join(' ')}`.toLowerCase();
        if (hay.includes(q)) {
          results.push({
            id: `rxn-${rxn.id}`,
            category: 'reaction',
            categoryLabel: `${ch.chapterNumber === 0 ? '命名' : `第${ch.chapterNumber}章`} · 闪卡`,
            title: rxn.name,
            snippet: rxn.selectivityHint,
            chapterId: ch.id,
            targetId: rxn.id,
            sourcePages: rxn.sourcePages,
          });
        }
      }

      for (const qz of ch.quizzes) {
        const hay = `${qz.stem} ${qz.explanation}`.toLowerCase();
        if (hay.includes(q)) {
          results.push({
            id: `qz-${qz.id}`,
            category: 'quiz',
            categoryLabel: `${ch.chapterNumber === 0 ? '命名' : `第${ch.chapterNumber}章`} · 习题`,
            title: qz.stem,
            snippet: qz.explanation,
            chapterId: ch.id,
            targetId: qz.id,
            sourcePages: qz.sourcePages,
          });
        }
      }
    }

    for (const mat of matrices) {
      const hay = `${mat.title} ${mat.subtitle} ${mat.keyTakeaways.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: `mat-${mat.id}`,
          category: 'matrix',
          categoryLabel: '机理对比矩阵',
          title: mat.title,
          snippet: mat.subtitle,
          targetId: mat.id,
          sourcePages: mat.sourcePages,
        });
      }
    }

    for (const item of identifications) {
      const hay = `${item.title} ${item.reagent} ${item.phenomenon} ${item.targetGroups.join(' ')} ${item.positiveExamples.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: `id-${item.id}`,
          category: 'identification',
          categoryLabel: '鉴别速查',
          title: item.title,
          snippet: `${item.reagent} → ${item.phenomenon}`,
          targetId: item.id,
          sourcePages: item.sourcePages,
        });
      }
    }

    return results.slice(0, 30);
  }, [query, chapters, matrices, identifications]);
}
