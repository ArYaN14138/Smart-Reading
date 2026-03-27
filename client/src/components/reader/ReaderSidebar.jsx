function ReaderSidebar({
  documentData,
  numPages,
  currentPage,
  secondaryPage,
  onPageSelect,
  isOpen,
  onClose,
}) {
  const pageItems = Array.from({ length: numPages }, (_, index) => index + 1);

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/30 backdrop-blur-sm transition-opacity duration-300 xl:hidden ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed left-0 top-[88px] z-40 h-[calc(100vh-88px)] w-[280px] overflow-y-auto border-r border-black/10 bg-white/78 px-4 py-5 backdrop-blur-xl transition-transform duration-300 dark:border-white/10 dark:bg-[#0f0f0f]/88 xl:static xl:block xl:w-auto xl:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">
          Library Item
        </p>
            <h2 className="mt-3 font-display text-2xl text-stone-900 dark:text-stone-100">
              {documentData.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">
              {documentData.originalName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-semibold text-stone-600 transition hover:bg-black/[0.04] dark:border-white/10 dark:text-stone-300 dark:hover:bg-white/10 xl:hidden"
          >
            Close
          </button>
        </div>

        <div className="space-y-3">
          {pageItems.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => {
                onPageSelect(page);
                onClose();
              }}
              className={`w-full rounded-[22px] border p-3 text-left transition-all duration-300 ${
                currentPage === page || secondaryPage === page
                  ? 'border-stone-950 bg-stone-950 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                  : 'border-black/10 bg-white/75 text-stone-700 hover:-translate-y-0.5 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-stone-200 dark:hover:bg-white/10'
              }`}
            >
              <div className="rounded-[18px] border border-current/10 bg-current/5 p-3">
                <div className="space-y-1 opacity-80">
                  <div className="h-1.5 w-8 rounded-full bg-current/40" />
                  <div className="h-1.5 w-full rounded-full bg-current/25" />
                  <div className="h-1.5 w-10/12 rounded-full bg-current/25" />
                  <div className="h-1.5 w-11/12 rounded-full bg-current/25" />
                </div>
              </div>
              <p className="mt-3 text-sm font-semibold">Page {page}</p>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}

export default ReaderSidebar;
