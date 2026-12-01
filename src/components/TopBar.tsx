import React, { useRef } from 'react';
import {
  BookOpen,
  Download,
  FlaskConical,
  Layers,
  Menu,
  PenTool,
  Search,
  Table2,
  Upload,
  type LucideIcon,
} from 'lucide-react';

export type ActiveTab = 'study' | 'flashcards' | 'matrix' | 'identification' | 'quiz';

export interface TopBarProps {
  readonly activeTab: ActiveTab;
  readonly onTabChange: (tab: ActiveTab) => void;
  readonly onOpenSearch: () => void;
  readonly onToggleMobileSidebar: () => void;
  readonly onExportProgress: () => void;
  readonly onImportProgress: (file: File) => void;
  readonly unresolvedMistakesCount: number;
  readonly masteredReactionsCount: number;
  readonly totalReactionsCount: number;
}

const NAV_ITEMS: ReadonlyArray<{
  id: ActiveTab;
  label: string;
  icon: LucideIcon;
}> = [
  { id: 'study', label: '章节精要', icon: BookOpen },
  { id: 'flashcards', label: '反应闪卡', icon: Layers },
  { id: 'matrix', label: '机理对比', icon: Table2 },
  { id: 'identification', label: '鉴别速查', icon: FlaskConical },
  { id: 'quiz', label: '刷题错题本', icon: PenTool },
];

export const TopBar: React.FC<Readonly<TopBarProps>> = ({
  activeTab,
  onTabChange,
  onOpenSearch,
  onToggleMobileSidebar,
  onExportProgress,
  onImportProgress,
  unresolvedMistakesCount,
  masteredReactionsCount,
  totalReactionsCount,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportProgress(file);
      e.target.value = '';
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
        {/* Left: Mobile Drawer Button + Brand Title */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-paper text-ink hover:bg-sand lg:hidden"
            aria-label="打开章节导航目录"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => onTabChange('study')}
            className="flex items-center gap-2.5 text-left group"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-forest text-ivory shadow-paper">
              <FlaskConical className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <h1 className="whitespace-nowrap font-serif text-sm font-bold tracking-tight text-ink group-hover:text-forest transition-colors sm:text-lg">
                有机化学期末手账
              </h1>
              <p className="hidden text-[11px] text-graphite sm:block tabular-nums">
                已掌握反应 {masteredReactionsCount}/{totalReactionsCount}
              </p>
            </div>
          </button>
        </div>

        {/* Center: 5 Module Tabs (Desktop) */}
        <nav className="hidden items-center gap-1 rounded-lg border border-hairline bg-sand/70 p-1 md:flex" aria-label="核心学习模块">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-ivory text-forest shadow-paper border border-hairline'
                    : 'text-graphite hover:text-ink hover:bg-ivory/50 border border-transparent'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
                <span>{item.label}</span>
                {item.id === 'quiz' && unresolvedMistakesCount > 0 && (
                  <span className="ml-0.5 rounded-full bg-terracotta px-1.5 py-0.2 text-[11px] font-mono font-semibold text-ivory tabular-nums">
                    {unresolvedMistakesCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search & Backup Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-hairline bg-paper px-3 text-sm text-graphite hover:border-forest/50 hover:text-ink transition-colors"
            title="全局搜索 (Ctrl+K)"
          >
            <Search className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">检索反应/试剂</span>
            <kbd className="hidden rounded border border-hairline bg-ivory px-1.5 py-0.5 font-mono text-[10px] text-graphite lg:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onExportProgress}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-paper text-graphite hover:text-forest hover:border-forest/50 transition-colors"
            title="导出学习进度与错题本 JSON"
            aria-label="导出学习进度 JSON"
          >
            <Download className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-paper text-graphite hover:text-forest hover:border-forest/50 transition-colors"
            title="导入学习进度 JSON 备份"
            aria-label="导入学习进度 JSON"
          >
            <Upload className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </div>

      {/* Mobile Bottom-of-Header Horizontal Scroller for 5 Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto border-t border-hairline bg-paper px-3 py-1.5 md:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium min-h-[40px] ${
                isActive
                  ? 'bg-forest text-ivory'
                  : 'bg-sand/60 text-graphite hover:text-ink'
              }`}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>{item.label}</span>
              {item.id === 'quiz' && unresolvedMistakesCount > 0 && (
                <span className="rounded-full bg-terracotta px-1.5 text-[10px] font-mono text-ivory tabular-nums">
                  {unresolvedMistakesCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
};
