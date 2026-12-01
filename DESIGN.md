# Design System: 有机化学期末冲刺手账工作台（Organic Chemistry Revision Studio）

## 1. Visual Theme & Atmosphere
An editorial academic field-notebook and paper-based laboratory workbench aesthetic. The atmosphere is calm, crisp, and intellectually focused — resembling a well-organized organic chemistry bench notebook printed on warm archival cream stock (`#F7F4EC`), paired with high-contrast carbon-ink skeletal formulas and restrained laboratory-green, Prussian-blue, and terracotta ink annotations.

- **Density:** Balanced to High-Utility Study Workbench (`6/10`) — generous breathing room around chemical skeletal formulas and reaction arrows, structured density in sidebar indexes and comparison matrices.
- **Variance:** Disciplined Asymmetric Split (`4/10`) — fixed collapsible chapter index rail on the left, high-focus study or flashcard canvas in the center, and quiet shortcut/mastery telemetry anchored at the edge.
- **Motion:** Static Restrained (`3/10`) — tactile 150–200ms card reveal and tab transitions only; respects `prefers-reduced-motion`.

## 2. Color Palette & Roles
Every surface, border, ink, and semantic state is strictly bound to this paper-and-ink laboratory system:

- **Warm Paper Cream** (`#F7F4EC`) — Primary application canvas background.
- **Archival Card Ivory** (`#FCFBF7`) — Elevated study cards, flashcard canvas, and matrix reading surfaces.
- **Notebook Rail Sand** (`#EFECE2`) — Secondary panel, collapsible chapter sidebar, and subtle table header tint.
- **Deep Carbon Ink** (`#1E2421`) — Primary body copy, headings, and all `smiles-drawer` chemical bond lines and atom labels. Never use pure black `#000000`.
- **Muted Graphite Gray** (`#535C56`) — Secondary annotations, source slide page numbers, keyboard shortcut hints, and metadata (maintains >= 4.5:1 WCAG AA contrast on `#F7F4EC` and `#FCFBF7`).
- **Lab Forest Green** (`#1B4D3E`) — Primary brand accent: active navigation state, primary action buttons, focus rings, and "Mastered" reaction badge.
- **Prussian Reagent Blue** (`#1E4E79`) — Secondary semantic ink: reaction conditions above/below arrows, mechanism notes, and selectivity rules.
- **Terracotta Caution Red** (`#B84A39`) — Error states, high-frequency exam traps, regioselectivity warnings, and Mistake Book markers.
- **Amber Ochre** (`#B47B2B`) — "Fuzzy / Needs Review" flashcard state and mid-priority review alerts.
- **Ruled Paper Border** (`#DFDBD0`) — Crisp `1px solid` structural dividers, matrix grid hairlines, and card frames.

## 3. Typography Rules
- **Academic Display & Chapter Headings:** `"Source Han Serif SC"`, `"Noto Serif SC"`, `"Songti SC"`, `"Instrument Serif"`, serif — controlled weight-driven hierarchy (`600`–`700`), tightened letter spacing on large titles, never screaming.
- **Body & Chinese Explanations:** `"PingFang SC"`, `"Microsoft YaHei UI"`, `"Noto Sans SC"`, `"Plus Jakarta Sans"`, sans-serif — relaxed line-height (`1.65`–`1.75` for Chinese study notes), readable measure (`62ch`–`68ch` max-width on prose blocks).
- **Chemical Formulas, Slide Refs & Metrics:** `"JetBrains Mono"`, `"Cascadia Mono"`, ui-monospace, monospace with `font-variant-numeric: tabular-nums` for reaction indices, page numbers (`P.12`), quiz counters, and accuracy percentages.
- **Banned Fonts:** `Inter`, generic novelty fonts, `Times New Roman`, `Georgia`.

## 4. Component Stylings
- **Buttons:** Flat crisp fills with `1px` borders and `6px`–`8px` corners; tactile `-1px` vertical press feedback on active click. Lab Forest Green (`#1B4D3E`) with `#FCFBF7` text for primary actions; `#EFECE2` or `#DFDBD0` outline for secondary actions. Zero neon outer glows.
- **Cards & Flashcard Stage:** `1px solid #DFDBD0` border on `#FCFBF7` surface, `8px`–`10px` subtle radius, restrained warm paper drop shadow (`0 2px 8px rgba(30, 36, 33, 0.04)`). No glassmorphism, no heavy thick borders, no equal-height 3-column SaaS feature card grids.
- **Reaction Equation Stage:** Centered horizontal equation flow (`Substrate(s)  --[Reagent Above / Condition Below]-->  Product(s)`), ample whitespace (`>= 24px` padding) around each `smiles-drawer` SVG so atom labels never touch borders or arrows.
- **Cloze / Active Recall Masks:** Masked conclusions or reagents render as crisp warm-sand pill slots (`#EFECE2` with `#1E4E79` dashed `1px` underline) that smoothly reveal on click or `Space` keypress.
- **Inputs & Search:** Top-aligned labels, `#FCFBF7` field background, `1px solid #DFDBD0`, visible `#1B4D3E` focus ring (`2px` offset) for keyboard navigation.
- **Scrollbars, Selection & Focus:** Custom styled thin scrollbar (`#DFDBD0` thumb on `#F7F4EC` track), warm green text selection (`rgba(27, 77, 62, 0.16)`), explicit `:focus-visible` outline on all interactive elements.

## 5. Layout Principles
- **Desktop Workbench (`>= 1024px`):** Left collapsible chapter index rail (`260px`–`280px`, `#EFECE2` surface, shows `0-命名`, `11–21`, `22 暂缺` disabled slot, `23`) + Central fluid study/flashcard canvas (`max-w-[1040px]`) + Top utility bar with global search (`Ctrl/Cmd + K`), module switcher (5 views), and progress backup controls.
- **Mobile Collapse (`< 768px`):** Sidebar collapses into an accessible slide-over drawer; reaction equations wrap cleanly from horizontal arrow flow to vertical stacked flow; all tap targets minimum `44px x 44px`; zero horizontal page overflow.
- **Containment & Grids:** Use CSS Grid for comparison matrices and two-pane layouts; never use `h-screen` (use `min-h-[100dvh]`).

## 6. Motion & Interaction
- **Focused Choreography:** Limit motion to 2 intentional moments: (1) flashcard answer reveal / cloze mask lift (`180ms cubic-bezier(0.22, 1, 0.36, 1)`), and (2) subtle chapter view crossfade (`150ms`).
- **Keyboard First:** Flashcard deck supports `Space` (reveal/hide), `1` / `2` / `3` (Mark Unseen / Fuzzy / Mastered), `Left` / `Right` arrows (Prev / Next card).
- **Accessibility:** Wrap transitions in `@media (prefers-reduced-motion: reduce)` fallbacks.

## 7. Anti-Patterns (Banned)
- NEVER use pure black (`#000000`) or pure stark white (`#FFFFFF`) as primary background.
- NEVER use purple/blue AI neon gradients, glowing shadows, or gradient headline text.
- NEVER use Emoji characters anywhere as UI icons (use unified `1.75px` stroke SVG icons such as Lucide).
- NEVER place generic English uppercase eyebrows or fake `01 / 02 / 03` decorative numbering.
- NEVER render unverified SMILES or overlap chemical labels with reaction arrows.
- NEVER invent out-of-syllabus chemical reactions, fake uptime metrics, or placeholder percentages.
