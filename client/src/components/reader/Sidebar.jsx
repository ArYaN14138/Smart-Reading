function Sidebar({
  documentData,
  numPages,
  currentPage,
  onPageSelect,
  isOpen,
  onClose,
}) {
  const pageItems = Array.from({ length: numPages }, (_, index) => index + 1);

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/20 backdrop-blur-sm transition-opacity duration-300 xl:hidden ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed left-0 top-[88px] z-40 h-[calc(100vh-88px)] w-[264px] overflow-y-auto border-r border-black/8 bg-white/80 px-4 py-5 backdrop-blur-xl transition-transform duration-300 dark:border-white/10 dark:bg-[#0f172a]/92 xl:static xl:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
              Pages
            </p>
            <h2 className="mt-3 truncate text-lg font-semibold tracking-tight text-neutral-950 dark:text-neutral-100">
              {documentData.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
              {documentData.originalName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-black/8 px-3 py-1.5 text-xs font-semibold text-neutral-600 transition hover:bg-neutral-100 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-white/10 xl:hidden"
          >
            Close
          </button>
        </div>

        <div className="space-y-3">
          {pageItems.map((page) => {
            return (
              <button
              key={page}
              type="button"
                onClick={() => {
                  onPageSelect(page);
                  onClose();
                }}
              className={`w-full rounded-xl border p-3 text-left transition-all duration-300 ${
                currentPage === page
                  ? 'border-neutral-950 bg-neutral-950 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950'
                  : 'border-black/8 bg-white text-neutral-700 hover:-translate-y-0.5 hover:bg-neutral-50 dark:border-white/10 dark:bg-white/5 dark:text-neutral-200 dark:hover:bg-white/10'
              }`}
              >
                <div className="rounded-lg border border-current/10 bg-current/5 p-3">
                  <div className="space-y-1 opacity-80">
                    <div className="h-1.5 w-8 rounded-full bg-current/40" />
                    <div className="h-1.5 w-full rounded-full bg-current/25" />
                    <div className="h-1.5 w-10/12 rounded-full bg-current/25" />
                    <div className="h-1.5 w-11/12 rounded-full bg-current/25" />
                  </div>
                </div>
                <p className="mt-3 text-sm font-semibold">Page {page}</p>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
