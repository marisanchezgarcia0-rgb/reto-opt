import { useCallback, useEffect, useState } from 'react';
import { SLIDES } from './data/presentationData';
import {
  clampSlideIndex,
  getNextSlideIndex,
  getPrevSlideIndex,
} from './utils/presentationLogic';
import { TopBar } from './components/TopBar';
import { SlideDeckControls } from './components/SlideDeckControls';
import { Slide01Cover, Slide02PurposeAndCycle } from './components/slides/CoverAndPurposeSlides';
import {
  Slide03CryptoCore,
  Slide04BackendApi,
  Slide05SecurityAndPrivacy,
  Slide06ClientPwa,
} from './components/slides/TechnicalScopeSlides';
import {
  Slide07OrchestrationAndRun,
  Slide08ScopeAndPhaseTwo,
  Slide09AcceptanceAndDemo,
} from './components/slides/OperationsAndRoadmapSlides';
import { ExecutiveDossierView } from './components/ExecutiveDossierView';

function getInitialSlideFromUrl(): number {
  if (typeof window === 'undefined') return 0;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('slide');
  if (!raw) return 0;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return clampSlideIndex(parsed - 1, SLIDES.length);
}

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(getInitialSlideFromUrl);
  const [viewMode, setViewMode] = useState<'slides' | 'dossier'>('slides');
  const [showNotes, setShowNotes] = useState<boolean>(false);

  const goToSlide = useCallback((index: number) => {
    setViewMode('slides');
    setCurrentSlideIndex(clampSlideIndex(index, SLIDES.length));
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlideIndex((prev) => getNextSlideIndex(prev, SLIDES.length));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentSlideIndex((prev) => getPrevSlideIndex(prev, SLIDES.length));
  }, []);

  useEffect(() => {
    if (viewMode !== 'slides') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'Home') {
        event.preventDefault();
        goToSlide(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToSlide(SLIDES.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, goNext, goPrev, goToSlide]);

  const activeSlide = SLIDES[currentSlideIndex];

  const renderActiveSlide = () => {
    switch (currentSlideIndex) {
      case 0:
        return <Slide01Cover onStartPresentation={() => goToSlide(1)} />;
      case 1:
        return <Slide02PurposeAndCycle />;
      case 2:
        return <Slide03CryptoCore />;
      case 3:
        return <Slide04BackendApi />;
      case 4:
        return <Slide05SecurityAndPrivacy />;
      case 5:
        return <Slide06ClientPwa />;
      case 6:
        return <Slide07OrchestrationAndRun />;
      case 7:
        return <Slide08ScopeAndPhaseTwo />;
      case 8:
        return <Slide09AcceptanceAndDemo />;
      default:
        return <Slide01Cover onStartPresentation={() => goToSlide(1)} />;
    }
  };

  return (
    <div
      className={
        viewMode === 'slides'
          ? 'min-h-screen lg:h-screen lg:overflow-hidden flex flex-col bg-white text-slate-900'
          : 'min-h-screen flex flex-col bg-white text-slate-900'
      }
    >
      <TopBar
        activeChapter={activeSlide.chapter}
        viewMode={viewMode}
        onJumpToChapter={goToSlide}
        onToggleViewMode={() =>
          setViewMode((prev) => (prev === 'slides' ? 'dossier' : 'slides'))
        }
        onResetHome={() => goToSlide(0)}
      />

      {viewMode === 'slides' ? (
        <>
          <main
            className={`flex-1 lg:overflow-y-auto flex flex-col ${
              currentSlideIndex === 0 ? 'justify-center' : 'justify-start'
            }`}
          >
            <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 py-6 sm:py-8">
              {renderActiveSlide()}
            </div>
          </main>

          <SlideDeckControls
            currentIndex={currentSlideIndex}
            showNotes={showNotes}
            onSelectSlide={goToSlide}
            onPrev={goPrev}
            onNext={goNext}
            onToggleNotes={() => setShowNotes((prev) => !prev)}
          />
        </>
      ) : (
        <main className="flex-1 bg-white">
          <ExecutiveDossierView onBackToSlides={() => setViewMode('slides')} />
        </main>
      )}
    </div>
  );
}
