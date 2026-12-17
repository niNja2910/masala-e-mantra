import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, Layers, Maximize2, Minimize2, X } from 'lucide-react';
import { SLIDES } from './data/pitchData';
import {
  Slide01Opening,
  Slide02MarketParadox,
  Slide03UntappedCustomer,
  Slide04ProductInnovation,
} from './components/slides/Slides01to04';
import {
  Slide05StrategicBreakthrough,
  Slide06MarketingEngine,
  Slide07ViralCampaign,
  Slide08Flywheel,
} from './components/slides/Slides05to08';
import {
  Slide09FinancialCase,
  Slide10ValidationPlan,
  Slide11InvestmentThesis,
  Slide12Closing,
} from './components/slides/Slides09to12';

type ViewMode = 'deck' | 'scroll';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [viewMode, setViewMode] = useState<ViewMode>('deck');
  const [isGridOpen, setIsGridOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const goToSlide = useCallback(
    (slideNumber: number) => {
      const clamped = Math.max(1, Math.min(SLIDES.length, slideNumber));
      setCurrentSlide(clamped);
      setIsGridOpen(false);
      if (viewMode === 'scroll') {
        const el = document.getElementById(`slide-${clamped}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [viewMode]
  );

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev < SLIDES.length ? prev + 1 : 1));
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev > 1 ? prev - 1 : SLIDES.length));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'Escape' && isGridOpen) {
        setIsGridOpen(false);
        return;
      }
      if (viewMode === 'deck' && !isGridOpen) {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          handlePrev();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, isGridOpen, handleNext, handlePrev]);

  const renderSlideByNumber = (num: number) => {
    switch (num) {
      case 1:
        return <Slide01Opening onGoToSlide={goToSlide} />;
      case 2:
        return <Slide02MarketParadox />;
      case 3:
        return <Slide03UntappedCustomer />;
      case 4:
        return <Slide04ProductInnovation />;
      case 5:
        return <Slide05StrategicBreakthrough />;
      case 6:
        return <Slide06MarketingEngine />;
      case 7:
        return <Slide07ViralCampaign />;
      case 8:
        return <Slide08Flywheel />;
      case 9:
        return <Slide09FinancialCase />;
      case 10:
        return <Slide10ValidationPlan />;
      case 11:
        return <Slide11InvestmentThesis />;
      case 12:
        return <Slide12Closing onRestartDeck={() => goToSlide(1)} />;
      default:
        return <Slide01Opening onGoToSlide={goToSlide} />;
    }
  };

  const activeMeta = SLIDES[currentSlide - 1];

  const navShortcuts = [
    { label: 'Diagnosis', slide: 2 },
    { label: 'Product', slide: 4 },
    { label: 'Campaign', slide: 7 },
    { label: 'Financials', slide: 9 },
    { label: 'Thesis', slide: 11 },
  ];

  return (
    <div className="min-h-screen bg-[#141210] text-[#FAF6F0] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#141210]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (single line, no subtitle/badge) */}
          <button
            type="button"
            onClick={() => goToSlide(1)}
            className="font-display text-lg font-extrabold tracking-tight text-white hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Mantra Masala
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#FAF6F0]/75">
            {navShortcuts.map((item) => {
              const isActive = currentSlide === item.slide && viewMode === 'deck';
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => goToSlide(item.slide)}
                  className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:text-white ${
                    isActive ? 'text-[#F59E0B] underline underline-offset-4' : ''
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsGridOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#141210] bg-[#F59E0B] hover:bg-[#fbbf24] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Grid className="w-3.5 h-3.5" aria-hidden="true" />
              All 12 Slides
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Stage Controls (below top bar) */}
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#FAF6F0]/75">
          <span className="font-mono font-bold text-[#F59E0B] tabular-nums">
            {String(activeMeta.id).padStart(2, '0')} / 12
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-white">{activeMeta.title}</span>
          <span className="hidden sm:inline text-white/40" aria-hidden="true">·</span>
          <span className="hidden sm:inline text-white/60">{activeMeta.category}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Segmented Switch */}
          <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('deck')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'deck'
                  ? 'bg-[#9E1B1B] text-white'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Deck View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('scroll')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'scroll'
                  ? 'bg-[#9E1B1B] text-white'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              All Slides
            </button>
          </div>

          {viewMode === 'deck' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 px-4 sm:px-6 pb-8 pt-2">
        {viewMode === 'deck' ? (
          <div className="space-y-4">
            {renderSlideByNumber(currentSlide)}

            {/* Quick 12-Slide Rail */}
            <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-center gap-1.5 pt-2">
              {SLIDES.map((s) => {
                const isActive = s.id === currentSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(s.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#F59E0B] text-[#141210] font-bold'
                        : 'bg-white/5 text-white/65 hover:bg-white/10 hover:text-white border border-white/10'
                    }`}
                  >
                    {String(s.id).padStart(2, '0')} {s.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {SLIDES.map((s) => (
              <div key={s.id}>{renderSlideByNumber(s.id)}</div>
            ))}
          </div>
        )}
      </main>

      {/* Slide Overview Grid Modal */}
      {isGridOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-4 sm:p-8 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Slide Overview Grid"
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/15">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  Mantra Masala · 12-Slide Strategy Deck
                </h2>
                <p className="text-xs text-white/65 mt-1">
                  Select any slide to jump directly into presentation view
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsGridOpen(false)}
                className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Close slide grid"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SLIDES.map((slide) => {
                const isCurrent = slide.id === currentSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      setViewMode('deck');
                      goToSlide(slide.id);
                    }}
                    className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#9E1B1B] border-[#F59E0B] text-white'
                        : 'bg-[#1C1917] border-white/10 hover:border-[#F59E0B]/60 text-[#FAF6F0]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs mb-2">
                      <span className={isCurrent ? 'text-[#FDE047] font-bold' : 'text-[#F59E0B] font-bold'}>
                        SLIDE {String(slide.id).padStart(2, '0')}
                      </span>
                      <span className="text-white/55">{slide.category}</span>
                    </div>
                    <div className="font-display text-lg font-extrabold leading-snug">
                      {slide.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
