import type { IdentificationItem } from '../types/chemistry';
import { CHAPTER_RAW_LIST } from './chapters';

/**
 * 补充并统一整合各章节课件明确讲授的高频鉴别与显色反应（确保全书高频鉴别零遗漏、100% 源自课件）
 */
const CURATED_IDENTIFICATIONS: ReadonlyArray<IdentificationItem> = [
  {
    id: 'id-br2-ccl4',
    title: '溴的四氯化碳溶液（或溴水）鉴别不饱和烃与小环',
    reagent: 'Br2 / CCl4（或 Br2 水）',
    conditions: '常温',
    phenomenon: '溴的红棕色迅速褪去（烷烃与苯环在无催化剂/无光照下不褪色）',
    targetGroups: ['烯烃 (C=C)', '炔烃 (C≡C)', '环丙烷', '醛糖（溴水区分醛糖/酮糖）'],
    positiveExamples: [
      '乙烯、丙烯等烯烃及炔烃：迅速褪色（第 13 章 P.30）',
      '环丙烷常温开环加成褪色（第 13 章 P.27）',
      '醛糖（如葡萄糖）能使溴水褪色生成糖酸（第 21 章 P.35）',
    ],
    negativeOrExceptions: [
      '烷烃（无光照）、苯（无 FeBr3 催化）不褪色',
      '酮糖（如果糖）不能使溴水褪色（第 21 章 P.35）',
    ],
    relatedChapterIds: ['ch13', 'ch21'],
    sourcePages: [27, 30, 35],
  },
  {
    id: 'id-kmno4',
    title: '酸性高锰酸钾溶液鉴别不饱和烃与芳烃侧链',
    reagent: 'KMnO4 / H+',
    conditions: '常温（烯/炔）或加热（苯环侧链 α-H）',
    phenomenon: '高锰酸钾紫红色褪去（烯烃/炔烃常温即褪色；含 α-H 的烷基苯加热可被氧化成苯甲酸）',
    targetGroups: ['烯烃', '炔烃', '含 α-H 的苯同系物'],
    positiveExamples: [
      '烯烃、炔烃与酸性 KMnO4 常温褪色，可用于鉴别烯烃与烷烃（第 13 章 P.37、62）',
      '甲苯、乙苯等有 α-H 的侧链芳烃可被 KMnO4 氧化成苯甲酸',
    ],
    negativeOrExceptions: [
      '烷烃与苯本身不能被 KMnO4 氧化；叔丁基苯无 α-H，不被 KMnO4 氧化',
    ],
    relatedChapterIds: ['ch13', 'ch14'],
    sourcePages: [37, 62],
  },
  {
    id: 'id-terminal-alkyne',
    title: '端基炔烃的金属炔化物沉淀鉴别',
    reagent: 'AgNO3 氨溶液 或 Cu2Cl2 氨溶液',
    conditions: '常温',
    phenomenon: 'AgNO3 氨溶液产生白色炔化银沉淀（AgC≡CAg↓）；Cu2Cl2 氨溶液产生红棕色炔化亚铜沉淀',
    targetGroups: ['乙炔及末端炔烃 (RC≡CH)'],
    positiveExamples: [
      'HC≡CH、RC≡CH 产生白色或红棕色沉淀（第 13 章 P.63）',
    ],
    negativeOrExceptions: [
      '内炔烃（如 2-丁炔 RC≡CR\'）无炔氢，不与上述试剂反应',
    ],
    relatedChapterIds: ['ch13'],
    sourcePages: [63],
  },
  {
    id: 'id-lucas',
    title: '卢卡斯（Lucas）试剂鉴别 C6 以下伯、仲、叔醇',
    reagent: '浓 HCl + 无水 ZnCl2',
    conditions: '常温观察浑浊/分层速度',
    phenomenon: '反应生成不溶于水的氯代烷使溶液变浑浊甚至分层，按产生浑浊的快慢区分醇级别',
    targetGroups: ['叔醇 (3°)', '仲醇 (2°)', '伯醇 (1°)', '烯丙型/苄基型醇'],
    positiveExamples: [
      '烯丙型醇、叔醇：常温立即变浑浊分层',
      '仲醇：数分钟内变浑浊（第 16 章 P.15–16）',
    ],
    negativeOrExceptions: [
      '伯醇（1°）常温下无明显现象（需加热数小时）；仅适用于 C6 以下水溶性低级醇',
    ],
    relatedChapterIds: ['ch16'],
    sourcePages: [15, 16],
  },
  {
    id: 'id-phenol-fecl3-br2',
    title: '苯酚（及烯醇结构）的 FeCl3 显色与溴水白色沉淀',
    reagent: 'FeCl3 溶液 / 饱和溴水',
    conditions: '常温',
    phenomenon: '与 FeCl3 发生特征显色（如苯酚呈蓝紫色）；与溴水立即生成 2,4,6-三溴苯酚白色沉淀',
    targetGroups: ['酚类 (Ar-OH)', '具有烯醇式结构的化合物（如 β-二酮）'],
    positiveExamples: [
      '苯酚与 FeCl3 形成 [Fe(OAr)6]3- 显色；苯酚与溴水定量生成三溴苯酚白色沉淀（第 16 章 P.24）',
    ],
    negativeOrExceptions: [
      '普通脂肪醇与 FeCl3 不显色；与溴水不发生三溴白色沉淀',
    ],
    relatedChapterIds: ['ch16'],
    sourcePages: [24],
  },
  {
    id: 'id-tollens-fehling',
    title: '托伦试剂（银镜）与斐林试剂鉴别醛与还原糖',
    reagent: 'Tollens [Ag(NH3)2]+OH- / Fehling (Cu2+ + 酒石酸钾钠 + NaOH)',
    conditions: '水浴微热',
    phenomenon: '托伦试剂生成光亮银镜 (Ag↓)；斐林试剂蓝色溶液褪去并生成砖红色氧化亚铜沉淀 (Cu2O↓)',
    targetGroups: ['脂肪醛', '芳香醛（仅托伦）', '单糖（醛糖及酮糖）', '还原性二糖（麦芽糖/乳糖）'],
    positiveExamples: [
      '醛类与还原糖（葡萄糖、果糖等）在托伦试剂中生成银镜（第 17 章 P.24，第 21 章 P.34–35）',
      '脂肪醛与还原糖使斐林试剂产生 Cu2O 砖红色沉淀',
    ],
    negativeOrExceptions: [
      '普通酮不能被托伦/斐林试剂氧化（但果糖等 α-羟基酮糖因异构化呈还原性）；蔗糖及多糖无还原性',
    ],
    relatedChapterIds: ['ch17', 'ch21'],
    sourcePages: [24, 34, 35, 41, 44],
  },
  {
    id: 'id-iodoform',
    title: '碘仿反应鉴别甲基酮与特定伯/仲醇',
    reagent: 'I2 + NaOH（或 NaOI）',
    conditions: '微热',
    phenomenon: '生成淡黄色、具有特殊消毒气味的碘仿晶体沉淀 (CHI3↓)',
    targetGroups: ['乙醛 (CH3CHO)', '甲基酮 (CH3COR)', '乙醇 (CH3CH2OH)', 'α-甲基仲醇 (CH3CH(OH)R)'],
    positiveExamples: [
      '丙酮、乙醛、2-丁酮、乙醇、异丙醇、2-丁醇均呈阳性（第 17 章 P.20、27，临床用于检查尿酮）',
    ],
    negativeOrExceptions: [
      '3-戊酮（不含 CH3CO-）、甲醇、丙-1-醇均不发生碘仿反应',
    ],
    relatedChapterIds: ['ch17'],
    sourcePages: [20, 22, 27],
  },
  {
    id: 'id-nitrous-acid-amines',
    title: '亚硝酸（NaNO2 + HCl）区分伯、仲、叔胺',
    reagent: 'NaNO2 + HCl（临用现配 HNO2）',
    conditions: '0–5°C（芳香伯胺）或室温',
    phenomenon: '脂肪伯胺放出无色 N2 气体；芳香伯胺低温生成重氮盐；仲胺生成黄色油状/固体 N-亚硝基胺；脂肪叔胺成盐无明显变化（芳香叔胺生成对亚硝基化合物）',
    targetGroups: ['伯胺 (1°)', '仲胺 (2°)', '叔胺 (3°)'],
    positiveExamples: [
      '脂肪伯胺与氨基酸/尿素定量放出 N2（第 19 章 P.25、37，第 23 章 P.6 Van Slyke 法）',
      '二乙胺、N-甲基苯胺生成难溶于水的黄色油状 N-亚硝基胺（第 19 章 P.27）',
    ],
    negativeOrExceptions: [
      '脂肪叔胺与 HNO2 仅成不稳定亚硝酸盐，加碱又游离出原叔胺（第 19 章 P.28）',
    ],
    relatedChapterIds: ['ch19', 'ch23'],
    sourcePages: [25, 26, 27, 28, 6],
  },
  {
    id: 'id-ninhydrin',
    title: '茚三酮显色反应鉴定 α-氨基酸',
    reagent: '茚三酮溶液',
    conditions: '加热',
    phenomenon: '具有游离氨基的 α-氨基酸显特征蓝紫色（罗曼氏紫），用于定性与定量鉴定',
    targetGroups: ['具游离氨基的 α-氨基酸'],
    positiveExamples: [
      '甘氨酸、丙氨酸等大多数编码 α-氨基酸均显蓝紫色（第 23 章 P.9）',
    ],
    negativeOrExceptions: [
      '脯氨酸、羟脯氨酸为亚氨基酸（无游离 -NH2），与茚三酮反应显黄色（非紫色）',
    ],
    relatedChapterIds: ['ch23'],
    sourcePages: [9],
  },
];

// 合并去重：优先保留精选统一条目，再补充各章特有未被覆盖的鉴别条目
const curatedIds = new Set(CURATED_IDENTIFICATIONS.map((i) => i.id));
const chapterIdentifications = CHAPTER_RAW_LIST.flatMap((ch) => ch.identifications ?? []).filter(
  (item) => !curatedIds.has(item.id),
);

export const ALL_IDENTIFICATIONS: ReadonlyArray<IdentificationItem> = [
  ...CURATED_IDENTIFICATIONS,
  ...chapterIdentifications,
];
