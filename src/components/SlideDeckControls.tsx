import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { SLIDES } from '../data/presentationData';

interface SlideDeckControlsProps {
  currentIndex: number;
  showNotes: boolean;
  onSelectSlide: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleNotes: () => void;
}

export function SlideDeckControls({
  currentIndex,
  showNotes,
  onSelectSlide,
  onPrev,
  onNext,
  onToggleNotes,
}: SlideDeckControlsProps) {
  const activeSlide = SLIDES[currentIndex];
  const progressPercent = ((currentIndex + 1) / SLIDES.length) * 100;

  return (
    <div className="no-print border-t border-slate-200 bg-white">
      <div className="h-[2px] w-full bg-slate-100" aria-hidden="true">
        <div
          className="h-full bg-blue-900 transition-transform duration-200 origin-left"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      {showNotes && (
        <div
          role="region"
          aria-label="Notas del ponente"
          className="border-b border-slate-200 bg-slate-50"
        >
          <div className="mx-auto max-w-[1240px] px-4 py-3.5 sm:px-8 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
            <span className="font-mono text-xs font-medium text-blue-900 whitespace-nowrap shrink-0">
              Guion ejecutivo · {activeSlide.number}
            </span>
            <p className="text-sm leading-relaxed text-slate-700">{activeSlide.speakerNote}</p>
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs font-medium tabular-nums text-slate-900 whitespace-nowrap shrink-0">
            {activeSlide.number} / 0{SLIDES.length}
          </span>
          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="text-xs text-slate-600 truncate hidden sm:inline">
            {activeSlide.shortTitle}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Índice de diapositivas"
          className="hidden lg:flex items-center gap-1"
        >
          {SLIDES.map((slide, index) => {
            const isCurrent = index === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Ir a diapositiva ${slide.number}: ${slide.shortTitle}`}
                onClick={() => onSelectSlide(index)}
                className={`px-2.5 py-1.5 font-mono text-xs tabular-nums rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
                  isCurrent
                    ? 'bg-slate-900 text-white font-medium'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {slide.number}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleNotes}
            aria-expanded={showNotes}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
              showNotes
                ? 'border-blue-900 bg-blue-50/70 text-blue-950'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Notas del ponente</span>
            <span className="sm:hidden">Notas</span>
          </button>

          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            aria-label="Diapositiva anterior"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex === SLIDES.length - 1}
            aria-label="Diapositiva siguiente"
            className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
          >
            <span>Siguiente</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
