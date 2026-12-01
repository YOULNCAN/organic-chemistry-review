import type { QuizQuestion } from '../../types/chemistry';

/**
 * 历年真题与考纲补充题库注册表（扩展预留口）
 * 后续将结构化真题 JSON 放入 src/data/exams/ 并在此数组中导出，
 * 即可自动合并至「互动刷题与错题本」与全局搜索中，无需改动渲染组件。
 */
export const EXTRA_EXAM_QUESTIONS: ReadonlyArray<QuizQuestion> = [];
