# Stitch UI Generation Prompts (Stage 2 Ready)

> 使用说明：本文件遵循 `enhance-prompt` 与 `stitch::generate-design` 规范，专门用于阶段 2 调用 Stitch MCP 生成高保真视觉稿。颜色、字体与圆角已统一收口至根目录 `DESIGN.md`（将在 Stitch 项目级 Design System 中配置），因此以下 Prompt 仅描述**页面结构、功能区块与交互信息层级**。

---

## Screen 1: 章节知识精要工作台（Chapter Study Workbench）

An academic organic chemistry revision workbench designed for focused final-exam preparation on desktop web.

**PLATFORM:** Web, Desktop-first (responsive collapse for mobile drawer)

**PAGE STRUCTURE:**
1. **Top Utility Bar:** Compact sticky header containing the application title on the left, a five-tab horizontal mode switcher in the center ("章节精要", "反应闪卡", "机理对比", "鉴别速查", "刷题错题本"), and a global search trigger (`Ctrl+K`) plus JSON progress export/import icon buttons on the right.
2. **Left Collapsible Chapter Navigation Rail:** Vertical structured index listing `0-有机化合物命名`, `第十一章` through `第二十一章`, an explicit muted placeholder slot for `第二十二章（暂缺）` with a reserved-for-expansion badge, and `第二十三章`. Each available chapter row displays its title, compact reaction card count, and a subtle completion progress indicator.
3. **Central Study Header & Mode Controls:** Chapter title, source slide page range reference, high-frequency exam focus summary strip (3 concise bullet takeaways), and a segmented toggle switching between "精读模式" (Full Reading Mode) and "背诵高亮模式" (Cloze Recall Mode with a "显示/隐藏全部遮罩" toggle).
4. **Structured Knowledge Point Cards:** Vertical stream of scannable academic notebook sections. Each knowledge card includes section title, source slide page badge, concise mechanism/property rules with inline interactive cloze-masked reagent/conclusion chips, clean chemical skeletal structure gallery, and collapsible "课件原例" (Course Slide Examples) callouts.

---

## Screen 2: “试剂-产物”遮罩闪卡工作台（Reaction Active Recall Stage）

A distraction-free active-recall flashcard stage tailored for memorizing organic chemistry reactions, reagents, and regio/stereoselectivity rules.

**PLATFORM:** Web, Desktop-first (with touch-friendly mobile action bar)

**PAGE STRUCTURE:**
1. **Top Filter & Recall Mode Toolbar:** Compact control strip with chapter scope selector (Single Chapter or "跨章节乱序抽背"), filter toggle ("全部反应" / "仅看未掌握与模糊"), and three-way mask mode switcher: "遮产物", "遮反应条件", "全遮仅留底物与反应名".
2. **Deck Progress Telemetry Strip:** Clean linear mastery bar showing counts of "已掌握", "模糊待巩固", and "未学习", plus current card position (`12 / 48`) in tabular numerals.
3. **Central Reaction Equation Stage Card:** Wide focal card displaying the reaction name and source slide page tag at top-left, mastery status pill at top-right, and a generous centered horizontal reaction equation: Substrate skeletal SVG on the left, structured reaction arrow in the center (reagent formula above the arrow, solvent/temperature/light conditions below the arrow), and Product skeletal SVG on the right. Masked zones render as clean clickable paper-sand reveal slots with a subtle "按 Space 或点击揭晓答案" cue.
4. **Reveal Drawer & Selectivity Hints:** Below the equation, an expandable mechanism & selectivity drawer displaying "选择性提示" (e.g., Markovnikov / Zaitsev / Walden inversion), "机理要点", and an optional "易错警示" callout box.
5. **Bottom Evaluation & Keyboard Shortcut Bar:** Three clear tactile mastery action buttons ("不熟 / 再练 [1]", "模糊 [2]", "已掌握 [3]") flanked by Previous/Next navigation buttons and concise keyboard shortcut legends.

---

## Screen 3: 机理对比矩阵与鉴别/刷题视图（Matrix, Identification Lab & Quiz）

A structured comparative reference and interactive practice view for high-confusion organic chemistry mechanisms, qualitative identification tests, and slide-derived quizzes.

**PLATFORM:** Web, Desktop-first

**PAGE STRUCTURE:**
1. **Sub-view Header & Search Filter:** Title block with quick-jump pills for different comparison topics (e.g., `SN1 / SN2 / E1 / E2 对比`, `苯环定位效应`, `含氮化合物碱性`, `立体化学构型判定`) or reagent/phenomenon instant search for the Identification Lab.
2. **Comparative Mechanism Matrix Table:** Clean academic rule-lined data matrix with sticky first column (Comparison Dimension: Rate Law, Stereochemistry, Solvent Effect, Substrate Reactivity, Rearrangement Tendency) and distinct semantic header columns (`SN1`, `SN2`, `E1`, `E2`), followed by a concise "课件核心结论" takeaway strip below the table.
3. **Identification Reagent Quick-Lookup Grid:** Structured two-column reference cards displaying Reagent & Condition, Observable Phenomenon (color change, precipitate, gas), Target Functional Groups, Positive Slide Examples, and Notable Exceptions.
4. **Interactive Quiz & Mistake Book Panel:** Single-question practice card showing question type tag, stem (with embedded chemical structure SVG when applicable), four radio-style selectable options, immediate feedback banner citing the exact slide explanation and linked reaction flashcard, plus a switchable "错题本专项重练" queue.
