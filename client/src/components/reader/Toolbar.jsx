import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  LayoutPanelLeft,
  Moon,
  PanelLeft,
  PanelRight,
  Rows3,
  SunMedium,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

function Toolbar({
  title,
  pageLabel,
  scale,
  fitMode,
  onScaleDown,
  onScaleUp,
  onPrev,
  onNext,
  onFitModeChange,
  onToggleSidebar,
  onToggleAiPanel,
}) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 px-4 py-4 md:px-6">
      <div className="glass-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/8 bg-white/75 px-4 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-white/5">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/dashboard"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/8 bg-white text-neutral-800 transition-all duration-300 hover:scale-[1.02] hover:bg-neutral-50 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100 dark:hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={onToggleSidebar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/8 bg-white text-neutral-800 transition-all duration-300 hover:scale-[1.02] hover:bg-neutral-50 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100 dark:hover:bg-white/10 xl:hidden"
          >
            <PanelLeft className="h-4 w-4" />
          </button>

          <div className="min-w-0">
            <p className="truncate text-lg font-semibold tracking-tight text-neutral-950 dark:text-neutral-100">
              {title}
            </p>
            <p className="truncate text-sm text-neutral-500 dark:text-neutral-400">{pageLabel}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ControlGroup>
            <IconButton onClick={onPrev}>
              <ChevronLeft className="h-4 w-4" />
            </IconButton>
            <div className="rounded-full bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-700 dark:bg-white/10 dark:text-neutral-100">
              {pageLabel}
            </div>
            <IconButton onClick={onNext}>
              <ChevronRight className="h-4 w-4" />
            </IconButton>
          </ControlGroup>

          <ControlGroup>
            <IconButton onClick={onScaleDown}>
              <ZoomOut className="h-4 w-4" />
            </IconButton>
            <div className="min-w-16 text-center text-sm font-semibold text-neutral-700 dark:text-neutral-100">
              {Math.round(scale * 100)}%
            </div>
            <IconButton onClick={onScaleUp}>
              <ZoomIn className="h-4 w-4" />
            </IconButton>
          </ControlGroup>

          <ControlGroup>
            <SegmentButton active={fitMode === 'width'} onClick={() => onFitModeChange('width')}>
              <Rows3 className="h-4 w-4" />
              Fit Width
            </SegmentButton>
            <SegmentButton active={fitMode === 'page'} onClick={() => onFitModeChange('page')}>
              <LayoutPanelLeft className="h-4 w-4" />
              Fit Page
            </SegmentButton>
          </ControlGroup>

          <button
            type="button"
            onClick={onToggleAiPanel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/8 bg-white text-neutral-800 transition-all duration-300 hover:scale-[1.02] hover:bg-neutral-50 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100 dark:hover:bg-white/10 2xl:hidden"
          >
            <PanelRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-black/8 bg-white px-4 text-sm font-semibold text-neutral-800 transition-all duration-300 hover:scale-[1.02] hover:bg-neutral-50 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100 dark:hover:bg-white/10"
          >
            {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </header>
  );
}

function ControlGroup({ children }) {
  return (
    <div className="glass-surface flex items-center gap-2 rounded-full border border-black/8 bg-white/70 p-1 dark:border-white/10 dark:bg-white/5">
      {children}
    </div>
  );
}

function IconButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-all duration-300 hover:bg-neutral-100 dark:text-neutral-100 dark:hover:bg-white/10"
    >
      {children}
    </button>
  );
}

function SegmentButton({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
        active
          ? 'bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950'
          : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-100 dark:hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );
}

export default Toolbar;
