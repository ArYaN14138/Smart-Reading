import { Languages, Sparkles } from 'lucide-react';

function ReaderSelectionBar({ selectedText, position, onMeaning, onExplain, isBusy }) {
  if (!selectedText || !position) {
    return null;
  }

  return (
    <div
      className="fixed z-50"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, calc(-100% - 12px))',
      }}
    >
      <div className="glass-surface min-w-[220px] rounded-2xl border border-black/8 bg-white/92 p-3 shadow-[0_18px_40px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-neutral-950/92">
        <p className="line-clamp-2 text-xs font-medium leading-5 text-neutral-500 dark:text-neutral-400">
          {selectedText}
        </p>

        <div className="mt-3 flex items-center gap-2">
          <ActionButton onClick={onMeaning} isBusy={isBusy} label="Meaning">
            <Languages className="h-4 w-4" />
          </ActionButton>
          <ActionButton onClick={onExplain} isBusy={isBusy} label="Explain">
            <Sparkles className="h-4 w-4" />
          </ActionButton>
        </div>
      </div>
    </div>
  );
}

function ActionButton({ children, label, onClick, isBusy }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isBusy}
      className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
    >
      {children}
      {label}
    </button>
  );
}

export default ReaderSelectionBar;
