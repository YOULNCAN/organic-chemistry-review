/**
 * 有机化学期末复习网站 - 核心领域模型与数据契约 (Schema v1)
 * 严禁脱离本地 PDF 课件唯一事实源；后续新增章节（如 ch22）、考纲或真题遵循本契约即可自动挂载。
 */

export type ChapterStatus = 'available' | 'missing';

export interface SmilesAsset {
  kind: 'smiles';
  smiles: string;
  label: string;
  formula?: string;
  caption?: string;
}

export interface SvgComponentAsset {
  kind: 'svgComponent';
  componentId: string;
  label: string;
  caption?: string;
}

export interface FigureImageAsset {
  kind: 'figureImage';
  /** 相对于 public/ 的静态路径，例如 /assets/figures/ch15/p09-sn2-ts.png */
  src: string;
  alt: string;
  sourcePage: number;
  caption?: string;
}

export type StructureAsset = SmilesAsset | SvgComponentAsset | FigureImageAsset;

export interface ClozeHighlight {
  /** 在精读正文或结论中需要支持“背诵高亮/遮罩”的精确片段 */
  phrase: string;
  hint?: string;
}

export interface CourseExample {
  title: string;
  prompt: string;
  answer: string;
  structures?: StructureAsset[];
  sourcePage: number;
}

export interface KnowledgePoint {
  id: string;
  title: string;
  summary: string;
  keyRules: string[];
  /** 用于“背诵高亮模式”一键遮罩的关键结论/试剂词 */
  highlights: ClozeHighlight[];
  structures?: StructureAsset[];
  courseExamples?: CourseExample[];
  examFrequency?: 'high' | 'medium' | 'basic';
  sourcePages: number[];
}

export interface ChapterSection {
  id: string;
  title: string;
  overview?: string;
  points: KnowledgePoint[];
  sourcePages: number[];
}

export interface ReactionCard {
  id: string;
  chapterId: string;
  name: string;
  substrates: StructureAsset[];
  /** 箭头上方主试剂（支持 KaTeX 行内化学式标记） */
  reagentsAbove: string;
  /** 箭头下方溶剂/温度/光照等条件 */
  conditionsBelow?: string;
  products: StructureAsset[];
  /** 核心选择性、定位规律或立体化学提示 */
  selectivityHint: string;
  /** 机理要点与速率/中间体说明 */
  mechanismNote: string;
  /** 课件提示的易错点或特例 */
  examTrap?: string;
  tags: string[];
  sourcePages: number[];
}

export interface MatrixRow {
  dimension: string;
  cells: Record<string, string>;
}

export interface ComparisonMatrix {
  id: string;
  title: string;
  subtitle: string;
  relatedChapterIds: string[];
  columns: {
    key: string;
    label: string;
    accent?: 'primary' | 'info' | 'warning' | 'danger';
  }[];
  rows: MatrixRow[];
  keyTakeaways: string[];
  sourcePages: number[];
}

export interface IdentificationItem {
  id: string;
  title: string;
  reagent: string;
  conditions?: string;
  phenomenon: string;
  targetGroups: string[];
  positiveExamples: string[];
  negativeOrExceptions: string[];
  relatedChapterIds: string[];
  sourcePages: number[];
}

export type QuizQuestionType =
  | 'nomenclature'
  | 'product-reagent'
  | 'identification'
  | 'mechanism-comparison';

export interface QuizOption {
  id: string;
  text: string;
  structure?: StructureAsset;
}

export interface QuizQuestion {
  id: string;
  chapterId: string;
  type: QuizQuestionType;
  stem: string;
  stemStructures?: StructureAsset[];
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
  relatedReactionId?: string;
  relatedKnowledgeId?: string;
  sourcePages: number[];
}

export interface FigureAuditEntry {
  pageNumber: number;
  reason: string;
  recommendedAssetKind: 'svgComponent' | 'figureImage';
  priority: 'high' | 'medium';
}

export interface ChapterData {
  id: string;
  chapterNumber: number;
  slug: string;
  title: string;
  sourceFile: string;
  totalPages: number;
  highFreqSummary: string[];
  sections: ChapterSection[];
  reactions: ReactionCard[];
  matrices?: ComparisonMatrix[];
  identifications?: IdentificationItem[];
  quizzes: QuizQuestion[];
  figureAuditList?: FigureAuditEntry[];
}

export interface ChapterRegistryItem {
  id: string;
  chapterNumber: number;
  slug: string;
  title: string;
  shortTitle: string;
  status: ChapterStatus;
  sourceFile?: string;
  missingNote?: string;
  reactionCount: number;
  quizCount: number;
}

export type CardMasteryState = 'unseen' | 'fuzzy' | 'mastered';

export interface MistakeRecord {
  questionId: string;
  chapterId: string;
  wrongCount: number;
  lastSelectedOptionId: string;
  lastAttemptAt: string;
  resolved: boolean;
}

export interface ChapterQuizStats {
  attempted: number;
  correct: number;
}

export interface StudyProgressSchemaV1 {
  schemaVersion: 1;
  updatedAt: string;
  cardMastery: Record<string, CardMasteryState>;
  mistakes: Record<string, MistakeRecord>;
  chapterQuizStats: Record<string, ChapterQuizStats>;
}
