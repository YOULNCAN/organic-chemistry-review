import type {
  ChapterData,
  ChapterRegistryItem,
  QuizQuestion,
  ReactionCard,
} from '../../types/chemistry';
import { EXTRA_EXAM_QUESTIONS } from '../exams';

import ch00 from './ch00-nomenclature.json';
import ch11 from './ch11-overview.json';
import ch12 from './ch12-stereochemistry.json';
import ch13 from './ch13-aliphatic-hydrocarbons.json';
import ch14 from './ch14-aromatic-hydrocarbons.json';
import ch15 from './ch15-haloalkanes.json';
import ch16 from './ch16-alcohols-phenols-ethers.json';
import ch17 from './ch17-aldehydes-ketones.json';
import ch18 from './ch18-carboxylic-acids.json';
import ch19 from './ch19-nitrogen-compounds.json';
import ch20 from './ch20-heterocycles-alkaloids.json';
import ch21 from './ch21-carbohydrates.json';
import ch23 from './ch23-amino-acids-proteins.json';

const AVAILABLE_CHAPTERS: ReadonlyArray<ChapterData> = [
  ch00 as ChapterData,
  ch11 as ChapterData,
  ch12 as ChapterData,
  ch13 as ChapterData,
  ch14 as ChapterData,
  ch15 as ChapterData,
  ch16 as ChapterData,
  ch17 as ChapterData,
  ch18 as ChapterData,
  ch19 as ChapterData,
  ch20 as ChapterData,
  ch21 as ChapterData,
  ch23 as ChapterData,
];

const SHORT_TITLES: Record<string, string> = {
  ch00: '有机化合物命名',
  ch11: '有机化学概述',
  ch12: '立体化学',
  ch13: '脂肪烃',
  ch14: '芳香烃',
  ch15: '卤代烃',
  ch16: '醇、酚、醚',
  ch17: '醛、酮',
  ch18: '羧酸及其衍生物',
  ch19: '含氮有机化合物',
  ch20: '杂环与生物碱',
  ch21: '糖类',
  ch23: '氨基酸与蛋白质',
};

export const CHAPTER_MAP: Record<string, ChapterData> = Object.fromEntries(
  AVAILABLE_CHAPTERS.map((ch) => [ch.id, ch]),
);

const availableRegistryItems: ChapterRegistryItem[] = AVAILABLE_CHAPTERS.map((ch) => ({
  id: ch.id,
  chapterNumber: ch.chapterNumber,
  slug: ch.slug,
  title: ch.title,
  shortTitle: SHORT_TITLES[ch.id] ?? ch.title,
  status: 'available',
  sourceFile: ch.sourceFile,
  reactionCount: ch.reactions.length,
  quizCount: ch.quizzes.length,
}));

const missingCh22Item: ChapterRegistryItem = {
  id: 'ch22',
  chapterNumber: 22,
  slug: 'ch22-reserved',
  title: '第二十二章（暂缺）',
  shortTitle: '第二十二章（暂缺）',
  status: 'missing',
  missingNote: '当前本地 PDF 课件暂缺第二十二章，已在数据注册表与侧边栏中预留扩展位。',
  reactionCount: 0,
  quizCount: 0,
};

export const CHAPTER_REGISTRY: ReadonlyArray<ChapterRegistryItem> = [
  ...availableRegistryItems,
  missingCh22Item,
].sort((a, b) => a.chapterNumber - b.chapterNumber);

export const ALL_REACTIONS: ReadonlyArray<ReactionCard> = AVAILABLE_CHAPTERS.flatMap(
  (ch) => ch.reactions,
);

export const ALL_QUIZZES: ReadonlyArray<QuizQuestion> = [
  ...AVAILABLE_CHAPTERS.flatMap((ch) => ch.quizzes),
  ...EXTRA_EXAM_QUESTIONS,
];

export const CHAPTER_REACTION_IDS: Record<string, string[]> = Object.fromEntries(
  AVAILABLE_CHAPTERS.map((ch) => [ch.id, ch.reactions.map((r) => r.id)]),
);

export const CHAPTER_RAW_LIST = AVAILABLE_CHAPTERS;
