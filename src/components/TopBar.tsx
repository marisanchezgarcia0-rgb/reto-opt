import { NAV_CHAPTERS, PROJECT_META, SlideChapter } from '../data/presentationData';

interface TopBarProps {
  activeChapter: SlideChapter;
  viewMode: 'slides' | 'dossier';
  onJumpToChapter: (slideIndex: number) => void;
  onToggleViewMode: () => void;
  onResetHome: () => void;
}

export function TopBar({
  activeChapter,
  viewMode,
  onJumpToChapter,
  onToggleViewMode,
  onResetHome,
}: TopBarProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-8 px-4 sm:px-8">
        <button
          type="button"
          onClick={onResetHome}
          className="font-serif text-lg font-semibold tracking-tight text-slate-950 whitespace-nowrap shrink-0 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 transition-colors cursor-pointer"
        >
          {PROJECT_META.codeName}
        </button>

        <nav
          aria-label="Secciones de la presentación"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_CHAPTERS.map((item) => {
            const isActive = viewMode === 'slides' && activeChapter === item.chapter;
            return (
              <button
                key={item.chapter}
                type="button"
                onClick={() => onJumpToChapter(item.targetSlideIndex)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
                  isActive
                    ? 'text-blue-900 font-semibold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-blue-900"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleViewMode}
            className="rounded-md bg-blue-900 px-4 py-2 text-xs font-medium text-white hover:bg-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {viewMode === 'slides' ? 'Vista completa' : 'Modo diapositivas'}
          </button>
        </div>
      </div>
    </header>
  );
}
