import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { ChapterSidebar } from './components/ChapterSidebar';
import { ChapterStudyView } from './components/ChapterStudyView';
import { FlashcardView } from './components/FlashcardView';
import { IdentificationLabView } from './components/IdentificationLabView';
import { MatrixView } from './components/MatrixView';
import { QuizView } from './components/QuizView';
import { SearchModal } from './components/SearchModal';
import { TopBar, type ActiveTab } from './components/TopBar';
import {
  ALL_QUIZZES,
  ALL_REACTIONS,
  CHAPTER_MAP,
  CHAPTER_REACTION_IDS,
  CHAPTER_REGISTRY,
} from './data/chapters';
import { ALL_IDENTIFICATIONS } from './data/identifications';
import { COMPARISON_MATRICES } from './data/matrices';
import { useGlobalSearch, type SearchResultItem } from './hooks/useGlobalSearch';
import { useStudyProgress } from './hooks/useStudyProgress';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('study');
  const [activeChapterId, setActiveChapterId] = useState<string>('ch00');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [targetReactionId, setTargetReactionId] = useState<string | null>(null);
  const [targetMatrixId, setTargetMatrixId] = useState<string | null>(null);
  const [targetQuestionId, setTargetQuestionId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ ok: boolean; text: string } | null>(null);

  const {
    progress,
    setCardMastery,
    recordQuizAnswer,
    toggleMistakeResolved,
    removeMistake,
    exportProgressJson,
    importProgressJson,
  } = useStudyProgress();

  const availableChapters = useMemo(
    () =>
      CHAPTER_REGISTRY.filter((c) => c.status === 'available').map((c) => CHAPTER_MAP[c.id]),
    [],
  );

  const activeChapter = CHAPTER_MAP[activeChapterId] ?? availableChapters[0];

  const searchResults = useGlobalSearch(
    searchQuery,
    availableChapters,
    COMPARISON_MATRICES,
    ALL_IDENTIFICATIONS,
  );

  const unresolvedMistakesCount = useMemo(
    () => Object.values(progress.mistakes).filter((m) => !m.resolved).length,
    [progress.mistakes],
  );

  const masteredReactionsCount = useMemo(
    () =>
      ALL_REACTIONS.filter((r) => progress.cardMastery[r.id] === 'mastered').length,
    [progress.cardMastery],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (ok: boolean, text: string) => {
    setToast({ ok, text });
    setTimeout(() => setToast(null), 3200);
  };

  const handleImport = async (file: File) => {
    const res = await importProgressJson(file);
    showToast(res.ok, res.message);
  };

  const handleExport = () => {
    exportProgressJson();
    showToast(true, '已导出学习进度与错题本 JSON 备份');
  };

  const handleSelectSearchResult = (item: SearchResultItem) => {
    setSearchOpen(false);
    if (item.chapterId && CHAPTER_MAP[item.chapterId]) {
      setActiveChapterId(item.chapterId);
    }
    if (item.category === 'knowledge') {
      setActiveTab('study');
    } else if (item.category === 'reaction') {
      setTargetReactionId(item.targetId);
      setActiveTab('flashcards');
    } else if (item.category === 'matrix') {
      setTargetMatrixId(item.targetId);
      setActiveTab('matrix');
    } else if (item.category === 'identification') {
      setActiveTab('identification');
    } else if (item.category === 'quiz') {
      setTargetQuestionId(item.targetId);
      setActiveTab('quiz');
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-paper text-ink">
      <TopBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMobileSidebar={() => setMobileSidebarOpen(true)}
        onExportProgress={handleExport}
        onImportProgress={handleImport}
        unresolvedMistakesCount={unresolvedMistakesCount}
        masteredReactionsCount={masteredReactionsCount}
        totalReactionsCount={ALL_REACTIONS.length}
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        <ChapterSidebar
          chapters={CHAPTER_REGISTRY}
          activeChapterId={activeChapter.id}
          onSelectChapter={(id) => {
            setActiveChapterId(id);
            if (activeTab === 'matrix' || activeTab === 'identification') {
              setActiveTab('study');
            }
          }}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          cardMastery={progress.cardMastery}
          chapterReactionIds={CHAPTER_REACTION_IDS}
        />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1040px]">
            {activeTab === 'study' && (
              <ChapterStudyView
                chapter={activeChapter}
                onGoToFlashcards={() => {
                  setTargetReactionId(null);
                  setActiveTab('flashcards');
                }}
                onGoToQuiz={() => {
                  setTargetQuestionId(null);
                  setActiveTab('quiz');
                }}
              />
            )}

            {activeTab === 'flashcards' && (
              <FlashcardView
                activeChapter={activeChapter}
                allReactions={ALL_REACTIONS}
                cardMastery={progress.cardMastery}
                onSetMastery={setCardMastery}
                initialReactionId={targetReactionId}
              />
            )}

            {activeTab === 'matrix' && (
              <MatrixView
                matrices={COMPARISON_MATRICES}
                initialMatrixId={targetMatrixId}
              />
            )}

            {activeTab === 'identification' && (
              <IdentificationLabView items={ALL_IDENTIFICATIONS} />
            )}

            {activeTab === 'quiz' && (
              <QuizView
                activeChapter={activeChapter}
                allQuestions={ALL_QUIZZES}
                mistakes={progress.mistakes}
                chapterQuizStats={progress.chapterQuizStats}
                onRecordAnswer={recordQuizAnswer}
                onToggleMistakeResolved={toggleMistakeResolved}
                onRemoveMistake={removeMistake}
                onJumpToReaction={(rxnId) => {
                  setTargetReactionId(rxnId);
                  setActiveTab('flashcards');
                }}
                onJumpToChapter={(chId) => {
                  setActiveChapterId(chId);
                  setActiveTab('study');
                }}
                initialQuestionId={targetQuestionId}
              />
            )}
          </div>
        </main>
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        results={searchResults}
        onSelectResult={handleSelectSearchResult}
      />

      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm shadow-paper-lg ${
            toast.ok
              ? 'border-forest/40 bg-ivory text-forest'
              : 'border-terracotta/40 bg-ivory text-terracotta'
          }`}
          role="status"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-1 text-graphite hover:text-ink"
            aria-label="关闭提示"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      )}
    </div>
  );
}
