import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  LayoutPanelLeft,
  PanelLeft,
  PanelRight,
  Rows3,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

function ReaderTopBar({
  title,
  currentPage,
  numPages,
  scale,
  fitMode,
  onScaleDown,
  onScaleUp,
  onPrev,
  onNext,
  onPageChange,
  onFitModeChange,
  onToggleSidebar,
  onToggleAiPanel,
}) {
  return (
    <header className="sticky top-0 z-30 px-4 py-4 md:px-6">
      <div className="glass-surface flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-black/10 bg-white/70 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 dark:border-white/10 dark:bg-white/5 dark:shadow-[0_18px_60px_rgba(0,0,0,0.32)]">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/dashboard"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 text-stone-800 transition-all duration-300 hover:scale-[1.03] hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={onToggleSidebar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/80 text-stone-800 transition-all duration-300 hover:scale-[1.03] hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:hover:bg-white/10 xl:hidden"
          >
            <PanelLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <p className="truncate font-display text-xl tracking-tight text-stone-950 dark:text-stone-100">
              {title}
            </p>
            <p className="truncate text-sm text-stone-500 dark:text-stone-400">
              Focus mode
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="glass-surface flex items-center gap-2 rounded-full border border-black/10 bg-white/70 p-1 dark:border-white/10 dark:bg-white/5">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentPage <= 1}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition-all duration-300 hover:bg-black/[0.04] disabled:cursor-not-allowed disabled:opacity-40 dark:text-stone-100 dark:hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <label className="rounded-full bg-black/[0.04] px-4 py-2 text-sm font-semibold text-stone-700 dark:bg-white/10 dark:text-stone-100">
              <input
                type="number"
                min="1"
                max={numPages || 1}
                value={currentPage}
                onChange={onPageChange}
                className="w-12 bg-transparent text-center outline-none"
              />
              <span className="mx-2 text-stone-400">/</span>
              <span>{numPages || '--'}</span>
            </label>
            <button
              type="button"
              onClick={onNext}
              disabled={currentPage >= numPages}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-stone-100 dark:hover:bg-stone-800"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="glass-surface flex items-center gap-2 rounded-full border border-black/10 bg-white/70 p-1 dark:border-white/10 dark:bg-white/5">
            <button
              type="button"
              onClick={onScaleDown}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition-all duration-300 hover:bg-black/[0.04] dark:text-stone-100 dark:hover:bg-white/10"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <div className="min-w-16 text-center text-sm font-semibold text-stone-700 dark:text-stone-100">
              {Math.round(scale * 100)}%
            </div>
            <button
              type="button"
              onClick={onScaleUp}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-700 transition-all duration-300 hover:bg-black/[0.04] dark:text-stone-100 dark:hover:bg-white/10"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          <div className="glass-surface flex items-center gap-1 rounded-full border border-black/10 bg-white/70 p-1 dark:border-white/10 dark:bg-white/5">
            <button
              type="button"
              onClick={() => onFitModeChange('width')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                fitMode === 'width'
                  ? 'bg-stone-950 text-white dark:bg-stone-100 dark:text-stone-950'
                  : 'text-stone-700 hover:bg-black/[0.04] dark:text-stone-100 dark:hover:bg-white/10'
              }`}
            >
              <Rows3 className="h-4 w-4" />
              Fit Width
            </button>
            <button
              type="button"
              onClick={() => onFitModeChange('page')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                fitMode === 'page'
                  ? 'bg-stone-950 text-white dark:bg-stone-100 dark:text-stone-950'
                  : 'text-stone-700 hover:bg-black/[0.04] dark:text-stone-100 dark:hover:bg-white/10'
              }`}
            >
              <LayoutPanelLeft className="h-4 w-4" />
              Fit Page
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleAiPanel}
            className="glass-surface inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 text-stone-800 transition-all duration-300 hover:scale-[1.03] hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:hover:bg-white/10 2xl:hidden"
          >
            <PanelRight className="h-4 w-4" />
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default ReaderTopBar;
