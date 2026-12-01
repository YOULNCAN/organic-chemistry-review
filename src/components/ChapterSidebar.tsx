import React from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Lock, X } from 'lucide-react';
import type { CardMasteryState, ChapterRegistryItem } from '../types/chemistry';

export interface ChapterSidebarProps {
  readonly chapters: ReadonlyArray<ChapterRegistryItem>;
  readonly activeChapterId: string;
  readonly onSelectChapter: (chapterId: string) => void;
  readonly collapsed: boolean;
  readonly onToggleCollapse: () => void;
  readonly mobileOpen: boolean;
  readonly onCloseMobile: () => void;
  readonly cardMastery: Record<string, CardMasteryState>;
  readonly chapterReactionIds: Record<string, string[]>;
}

export const ChapterSidebar: React.FC<Readonly<ChapterSidebarProps>> = ({
  chapters,
  activeChapterId,
  onSelectChapter,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  cardMastery,
  chapterReactionIds,
}) => {
  const renderChapterList = (isCollapsed: boolean) => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-hairline px-3.5 py-3">
        {!isCollapsed && (
          <div>
            <p className="font-serif text-sm font-bold text-ink">课程章节索引</p>
            <p className="text-[11px] text-graphite tabular-nums">13 份课件 · 暂缺第 22 章</p>
          </div>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          className="hidden h-8 w-8 items-center justify-center rounded border border-hairline bg-ivory text-graphite hover:text-ink lg:inline-flex"
          title={isCollapsed ? '展开章节导航' : '收起章节导航'}
          aria-label={isCollapsed ? '展开章节导航' : '收起章节导航'}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="inline-flex h-9 w-9 items-center justify-center rounded border border-hairline bg-ivory text-graphite lg:hidden"
          aria-label="关闭章节导航"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-2 space-y-1" aria-label="章节列表">
        {chapters.map((ch) => {
          const isActive = ch.id === activeChapterId;
          const isMissing = ch.status === 'missing';
          const rxnIds = chapterReactionIds[ch.id] ?? [];
          const masteredCount = rxnIds.filter((id) => cardMastery[id] === 'mastered').length;
          const pct = rxnIds.length > 0 ? Math.round((masteredCount / rxnIds.length) * 100) : 0;

          if (isMissing) {
            return (
              <div
                key={ch.id}
                className="flex items-center gap-2 rounded-md border border-dashed border-hairline bg-paper/60 px-2.5 py-2 text-graphite/75"
                title={ch.missingNote ?? '当前资料库暂缺本章，已预留扩展位'}
              >
                <Lock className="h-3.5 w-3.5 shrink-0 text-graphite/60" strokeWidth={1.75} />
                {!isCollapsed && (
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-medium">第 22 章（暂缺）</div>
                    <div className="truncate text-[10px] text-graphite/70">已预留扩展注册位</div>
                  </div>
                )}
              </div>
            );
          }

          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                onSelectChapter(ch.id);
                onCloseMobile();
              }}
              className={`w-full rounded-md border px-2.5 py-2 text-left transition-colors min-h-[44px] ${
                isActive
                  ? 'border-forest/40 bg-ivory text-forest shadow-paper'
                  : 'border-transparent text-ink hover:border-hairline hover:bg-ivory/60'
              }`}
              title={ch.title}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tabular-nums text-prussian shrink-0">
                  {ch.chapterNumber === 0 ? '00' : String(ch.chapterNumber)}
                </span>
                {!isCollapsed && (
                  <span className="flex-1 truncate text-[13px] font-medium">
                    {ch.shortTitle}
                  </span>
                )}
                {!isCollapsed && rxnIds.length > 0 && (
                  <span className="flex items-center gap-0.5 font-mono text-[10px] tabular-nums text-graphite shrink-0">
                    {pct === 100 && <CheckCircle2 className="h-3 w-3 text-forest" />}
                    {masteredCount}/{rxnIds.length}
                  </span>
                )}
              </div>
              {!isCollapsed && rxnIds.length > 0 && (
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-hairline">
                  <div
                    className="h-full rounded-full bg-forest transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Rail */}
      <aside
        className={`hidden shrink-0 border-r border-hairline bg-sand/75 transition-all lg:block ${
          collapsed ? 'w-[64px]' : 'w-[268px]'
        }`}
      >
        <div className="sticky top-[57px] h-[calc(100dvh-57px)]">
          {renderChapterList(collapsed)}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-ink/30"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[280px] max-w-[85vw] border-r border-hairline bg-sand shadow-paper-lg">
            {renderChapterList(false)}
          </aside>
        </div>
      )}
    </>
  );
};
