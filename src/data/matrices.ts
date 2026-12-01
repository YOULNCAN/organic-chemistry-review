import type { ComparisonMatrix } from '../types/chemistry';
import { CHAPTER_RAW_LIST } from './chapters';

/**
 * 跨章节核心机理与易混规则横向对比矩阵
 * 严格提炼自本地 13 份 PDF 课件（ch12, ch13, ch14, ch15, ch16, ch17, ch18, ch19, ch20, ch21, ch23）
 */
const CURATED_MATRICES: ReadonlyArray<ComparisonMatrix> = [
  {
    id: 'mat-haloalkane-sn-e',
    title: '卤代烃核心反应与三类卤代烯烃活泼性对比',
    subtitle: '亲核取代 (SN) vs β-消除 (Saytzeff 规则) 及三类卤代烯烃结构活性对照（第 15–16 章）',
    relatedChapterIds: ['ch15', 'ch16'],
    columns: [
      { key: 'sn', label: '亲核取代 (SN)', accent: 'primary' },
      { key: 'elim', label: 'β-消除 (Saytzeff)', accent: 'info' },
      { key: 'allylic', label: '烯丙型 / 苄基型卤代烃', accent: 'warning' },
      { key: 'vinylic', label: '乙烯型 / 苯基型卤代烃', accent: 'danger' },
    ],
    rows: [
      {
        dimension: '典型试剂与条件',
        cells: {
          sn: 'NaOH/H2O（水解）；CN-/乙醇（增碳）；NaOR\'（成醚）；AgNO3/乙醇',
          elim: 'KOH / 乙醇，共热 (Δ)',
          allylic: 'AgNO3 / 乙醇溶液，常温即可反应',
          vinylic: 'AgNO3 / 乙醇溶液，加热亦无反应',
        },
      },
      {
        dimension: '核心方向与规则',
        cells: {
          sn: '亲核试剂 Nu- 进攻带 δ+ 的 α-C，取代卤素 X-；伯卤代烷易发生',
          elim: '查依采夫规则：消去含氢较少的 β-C 上的氢，生成双键取代基更多、更稳定的烯烃；若可生成 π-π 共轭烯烃则为主产物',
          allylic: '离去 X- 后形成共轭稳定的烯丙基/苄基碳正离子及较稳定过渡态',
          vinylic: 'C-X 碳为 sp2 杂化，且卤素孤对电子与 π 键形成 p-π 共轭，键能增大、键长缩短',
        },
      },
      {
        dimension: '活性顺序 / 现象',
        cells: {
          sn: '醇与 HX（卢卡斯试剂）取代活性：烯丙型醇 > 3°醇 > 2°醇 > 1°醇；HI > HBr > HCl',
          elim: '脱卤化氢活性：3°卤代烷 > 2°卤代烷 > 1°卤代烷；R-I > R-Br > R-Cl',
          allylic: '常温立即生成 AgX↓（孤立型 n>1 需加热生成 AgX↓）',
          vinylic: '加热无 AgX↓ 生成，难以发生常规亲核取代',
        },
      },
    ],
    keyTakeaways: [
      '同一卤代烷在不同溶剂下方向逆转：NaOH/H2O 主发生亲核取代成醇；KOH/乙醇共热主发生 β-消除成烯。',
      'AgNO3/乙醇鉴别活泼性：烯丙基型/苄基型（常温沉淀）> 孤立型（加热沉淀）> 乙烯型/苯基型（加热不沉淀）。',
    ],
    sourcePages: [8, 9, 10, 11, 12, 14, 15, 16],
  },
  {
    id: 'mat-aromatic-directing',
    title: '苯环亲电取代定位效应分类（邻对位 vs 间位）',
    subtitle: '取代基的诱导效应与共轭效应共同决定反应速率与进入位置（第十四章 P.20–28）',
    relatedChapterIds: ['ch14'],
    columns: [
      { key: 'strong_op', label: '强致活 · 邻对位定位基', accent: 'primary' },
      { key: 'weak_op', label: '弱致活 · 邻对位定位基', accent: 'info' },
      { key: 'halo_op', label: '弱致钝 · 邻对位定位基', accent: 'warning' },
      { key: 'meta', label: '致钝 · 间位定位基（第 II 类）', accent: 'danger' },
    ],
    rows: [
      {
        dimension: '典型取代基',
        cells: {
          strong_op: '-OH, -OR, -NH2, -NHR, -NR2, -NHCOCH3（含孤对电子）',
          weak_op: '-CH3, -R（烷基，-C2H5 等）, -Ar',
          halo_op: '-F, -Cl, -Br, -I（卤素）',
          meta: '-NO2, -SO3H, -CN, -CHO, -COR, -COOH, -COOR, -CF3, -NR3+',
        },
      },
      {
        dimension: '电子效应机制',
        cells: {
          strong_op: '供电子共轭效应 (+C) > 吸电子诱导效应 (-I)，显著增加苯环邻、对位电子云密度',
          weak_op: '供电子诱导效应 (+I) 与 σ-π 超共轭效应 (+C)，使苯环及邻对位电子云密度升高',
          halo_op: '吸电子诱导 (-I) > 供电子 p-π 共轭 (+C) 导致整体致钝；但位置仍由 +C 共轭效应决定为邻/对位',
          meta: '吸电子共轭效应 (-C) 与吸电子诱导效应 (-I) 使苯环电子云密度降低，邻对位降低尤甚',
        },
      },
      {
        dimension: '对亲电取代的影响',
        cells: {
          strong_op: '反应极易进行（如苯酚与溴水常温即生成 2,4,6-三溴苯酚白色沉淀）',
          weak_op: '比苯更易发生硝化、卤代，主要生成邻、对位取代产物（体积大时邻位受阻、对位为主）',
          halo_op: '反应速率比苯慢，但新引入基团主要进入邻、对位',
          meta: '反应比苯困难（强条件），新引入基团主要进入间位（且常难发生傅-克反应）',
        },
      },
    ],
    keyTakeaways: [
      '定位基铁律：活性由“共轭 + 诱导”共同决定（卤素例外：-I > +C 致钝）；进入位置始终由共轭效应主导（+C 定邻对位，-C 定间位）。',
      '苯环上已有两个定位基且定位方向冲突时，以活化能力更强（第 I 类 > 第 II 类；强致活 > 弱致活）的基团为主导。',
    ],
    sourcePages: [20, 21, 22, 23, 24, 27, 28],
  },
  {
    id: 'mat-four-reactions',
    title: '四大核心有机反应类型横向对比',
    subtitle: '亲电加成、亲电取代、亲核加成与亲核取代的反应底物、试剂特征与立体/区域规律（第 13–18 章）',
    relatedChapterIds: ['ch13', 'ch14', 'ch15', 'ch17', 'ch18'],
    columns: [
      { key: 'ea', label: '亲电加成', accent: 'primary' },
      { key: 'es', label: '亲电取代', accent: 'info' },
      { key: 'na', label: '亲核加成', accent: 'warning' },
      { key: 'ns', label: '亲核取代 / 酰基取代', accent: 'danger' },
    ],
    rows: [
      {
        dimension: '典型底物与官能团',
        cells: {
          ea: '烯烃 C=C、炔烃 C≡C、共轭二烯烃、小环环烷烃（三/四元环）',
          es: '苯环及其同系物、苯酚、芳胺及吡咯/呋喃/噻吩/吡啶等杂环',
          na: '醛、酮的羰基 C=O（δ+C=O δ-）',
          ns: '卤代烃 (C-X)、醇 (C-OH)；羧酸衍生物 (RCOX 等发生亲核酰基取代)',
        },
      },
      {
        dimension: '典型试剂',
        cells: {
          ea: 'Br2/CCl4、HX、H2O/H+、H2SO4、BH3',
          es: 'X2/FeX3、混酸 HNO3/H2SO4、浓 H2SO4、RX/AlCl3、RCOCl/AlCl3',
          na: 'HCN、NaHSO3、ROH/H+、RMgX（格氏试剂）、NH2OH / NH2NH2',
          ns: 'OH-、CN-、OR\'-、HX(Lucas)；衍生物水/醇/氨解',
        },
      },
      {
        dimension: '核心规律与活性排序',
        cells: {
          ea: '马氏规则（氢加在含氢较多的双键碳上，经更稳定碳正离子）；HBr 存在过氧化物时反马氏（自由基机理）；共轭二烯低温 1,2-加成、高温 1,4-加成',
          es: '经 σ-络合物后脱 H+ 恢复芳香性；五元杂环（吡咯/呋喃/噻吩）活性 > 苯 > 吡啶；邻对/间位定位效应',
          na: '活性：甲醛 > 脂肪醛 > 脂肪甲基酮 > 芳香醛酮 > 位阻大酮（空间位阻 + 诱导效应）',
          ns: '羧酸衍生物亲核酰基取代活性：酰氯 > 酸酐 > 酯 > 酰胺（离去基碱性与共轭稳定性决定）',
        },
      },
    ],
    keyTakeaways: [
      '同时存在 C=C 与 C≡C 时，1 mol Br2 亲电加成优先发生在双键上（第 13 章 P.61）。',
      '醛酮羰基是缺电子碳，故发生亲核加成；烯烃 π 键富电子，故发生亲电加成。',
    ],
    sourcePages: [30, 37, 61],
  },
  {
    id: 'mat-nitrogen-heterocycles',
    title: '含氮化合物与五元/六元杂环芳香性及碱性对比',
    subtitle: '综合第十九章（胺）与第二十章（杂环与生物碱）电子云密度与杂化轨道分析',
    relatedChapterIds: ['ch19', 'ch20'],
    columns: [
      { key: 'aliphatic', label: '季铵碱 & 脂肪胺', accent: 'primary' },
      { key: 'pyridine', label: '氨 & 吡啶 (六元杂环)', accent: 'info' },
      { key: 'aniline', label: '芳香胺 (苯胺类)', accent: 'warning' },
      { key: 'pyrrole', label: '吡咯 (五元富电子杂环)', accent: 'danger' },
    ],
    rows: [
      {
        dimension: 'N 原子杂化与孤对电子去向',
        cells: {
          aliphatic: 'sp3 杂化，烷基供电子；水溶液中受电子效应、溶剂化与空间位阻共同影响',
          pyridine: '吡啶 N 为 sp2 杂化，1 个 p 电子参与大 π 键，孤对电子处于 sp2 轨道未参与共轭',
          aniline: 'N 上孤对电子与苯环发生 p-π 共轭，电子云向苯环离域，N 上电子云密度降低',
          pyrrole: 'N 上孤对电子（2 个电子）全部参与五元环 6π 芳香共轭体系，故环属“富 π 环”',
        },
      },
      {
        dimension: '水溶液碱性强弱总序',
        cells: {
          aliphatic: '季铵碱（完全电离有 OH-）> 脂肪仲胺 > 脂肪伯胺、脂肪叔胺（如二甲胺 > 甲胺 > 三甲胺）',
          pyridine: '氨 (NH3) > 吡啶（因吡啶 N 为 sp2 杂化，电负性比 sp3 大，吸电子更强，故弱于氨与脂肪胺）',
          aniline: '吡啶 (pKb≈8.8) > 苯胺 (pKb≈9.3)（苯环上供电子基增强碱性，吸电子基如 -NO2 显著减弱碱性）',
          pyrrole: '碱性极弱（几乎不显碱性，不能与酸成稳定盐）；反而 N-H 具微弱酸性（pKa=17.5，可与固体 KOH 共热成盐）',
        },
      },
      {
        dimension: '芳香亲电取代特征',
        cells: {
          aliphatic: '无芳香环；与 HNO2 区分伯（放 N2）/仲（黄色油状 N-亚硝基胺）/叔胺',
          pyridine: '缺电子芳环，亲电取代比苯困难（剧烈条件），主要进入 β 位（3 位）；易发生亲核取代（α/γ 位）',
          aniline: '-NH2 为强致活邻对位定位基；重氮化反应（NaNO2+HCl, 0–5°C）生成重氮盐',
          pyrrole: '“富 π”杂环，亲电取代活性远高于苯（与呋喃、噻吩类似），主要进入 α 位（2 位）',
        },
      },
    ],
    keyTakeaways: [
      '碱性记忆总链：季铵碱 > 脂肪仲胺 > 脂肪伯胺、叔胺 > 氨 > 吡啶 > 苯胺 > 吡咯（> 酰胺）。',
      '五元杂环吡咯/呋喃/噻吩亲电取代主入 α 位；六元杂环吡啶亲电取代主入 β 位且条件苛刻。',
    ],
    sourcePages: [11, 12, 13, 14, 16, 19],
  },
  {
    id: 'mat-stereochemistry',
    title: '立体化学构型判定体系与糖类构象/变旋光对比',
    subtitle: '构象异构、顺反 (Z/E)、对映异构 (R/S)、相对构型 (D/L) 与环状糖端基异构 (α/β) 汇总（第 12、21、23 章）',
    relatedChapterIds: ['ch12', 'ch21', 'ch23'],
    columns: [
      { key: 'conf', label: '构象异构 (Newman/椅式)', accent: 'info' },
      { key: 'ze_rs', label: 'Z/E 与 R/S 绝对构型', accent: 'primary' },
      { key: 'dl', label: 'D/L 相对构型 (糖/氨基酸)', accent: 'warning' },
      { key: 'anomer', label: 'Haworth α/β 与变旋光', accent: 'danger' },
    ],
    rows: [
      {
        dimension: '核心判定标准',
        cells: {
          conf: '单键旋转产生：乙烷交叉式稳（对位交叉 > 邻位交叉 > 重叠式）；环己烷椅式大取代基优先占 e 键（平伏键）',
          ze_rs: 'CIP 次序规则（原子序数大者优先）：双键同侧高优先为 Z、异侧为 E；手性碳最小基团在后，其余 1→2→3 顺时针 R、逆时针 S',
          dl: 'Fischer 投影竖后横前：糖类看离羰基最远的手性碳（如葡萄糖 C5），-OH 在右为 D、在左为 L；天然编码 α-氨基酸多为 L-型（-NH2 在左）',
          anomer: '糖成半缩醛环后新增 C1 手性碳（端基碳）：Haworth 式中 C1-OH 与 C5-CH2OH 异侧（D 糖朝下）为 α，同侧（D 糖朝上）为 β',
        },
      },
      {
        dimension: '常见易错点',
        cells: {
          conf: '构象之间能垒较低，常温下迅速相互转化，一般不能分离出单一构象异构体',
          ze_rs: 'Fischer 投影中若最小基团在横键上（指向前），观察到的 1→2→3 顺/逆时针结果必须翻转！',
          dl: 'D/L 与旋光方向 (+)/(-) 无固定对应关系（如 D-果糖呈左旋 (-)）',
          anomer: '游离半缩醛羟基糖（单糖、还原性二糖）在水溶液中通过开链式相互转化达到平衡（α 36% ⇌ β 64%）即变旋光；糖苷与非还原性二糖（如蔗糖）无变旋光',
        },
      },
    ],
    keyTakeaways: [
      '分子有无手性的根本判据：无对称面 (σ)、无对称中心 (i)（含手性碳但具对称面的内消旋体 meso 无旋光性）。',
      '半缩醛羟基是糖类发生变旋光、成脎反应、被托伦/斐林试剂氧化（还原糖）的共同结构基础。',
    ],
    sourcePages: [3, 6, 34, 35, 38, 41, 44],
  },
];

const curatedMatrixIds = new Set(CURATED_MATRICES.map((m) => m.id));
const chapterMatrices = CHAPTER_RAW_LIST.flatMap((ch) => ch.matrices ?? []).filter(
  (m) => !curatedMatrixIds.has(m.id),
);

export const COMPARISON_MATRICES: ReadonlyArray<ComparisonMatrix> = [
  ...CURATED_MATRICES,
  ...chapterMatrices,
];
