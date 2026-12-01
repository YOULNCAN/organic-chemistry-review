# 历年真题与题库扩展目录（`materials/exams/`）

本目录用于存放后续补充的历年期末真题、模拟卷或阶段测验原卷及结构化题库 JSON。

## 挂载约定
1. 原始真题文档放入本目录后，按 `src/types/chemistry.ts` 中的 `QuizQuestion` Schema 整理为 `.json` 文件（如 `exam-2024.json`）。
2. 在前端数据注册表 `src/data/exams/index.ts` 中登记即可自动合并至「互动刷题与错题本」模块的专项真题池与全局搜索中，无需修改题库渲染组件。
3. 暂缺的第二十二章（`ch22`）资料补齐后，按相同 `ChapterData` Schema 放入 `src/data/chapters/` 并更新注册表 `status: 'available'` 即可自动激活侧边栏与全部联动功能。
