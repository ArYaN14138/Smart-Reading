import { Document, Page } from 'react-pdf';

function ReaderCanvas({
  fileUrl,
  currentPage,
  secondaryPage,
  isSpreadMode,
  pageWidth,
  onLoadSuccess,
  onLoadError,
  onSourceError,
  errorMessage,
  readerRef,
}) {
  return (
    <div className="reader-stage h-[calc(100vh-88px)] overflow-auto px-4 py-6 md:px-8">
      <div className="mx-auto flex min-h-full max-w-[1600px] items-start justify-center">
        <div
          ref={readerRef}
          className="w-full rounded-[38px] border border-black/8 bg-[linear-gradient(180deg,_rgba(255,255,255,0.16)_0%,_rgba(255,255,255,0.05)_100%)] p-4 shadow-[0_42px_120px_rgba(54,28,25,0.16)] dark:border-white/10 dark:bg-[linear-gradient(180deg,_rgba(255,255,255,0.04)_0%,_rgba(255,255,255,0.02)_100%)] dark:shadow-[0_36px_120px_rgba(0,0,0,0.28)]"
        >
          <div className="relative overflow-hidden rounded-[34px] border border-[#d2c6c0] bg-[linear-gradient(180deg,_#f1d8d2_0%,_#efd8d2_100%)] p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35),0_24px_80px_rgba(70,42,37,0.12)] dark:border-white/8 dark:bg-[linear-gradient(180deg,_#111111_0%,_#171717_100%)] md:p-10">
            {isSpreadMode ? (
              <>
                <div className="pointer-events-none absolute inset-y-6 left-3 w-6 rounded-full bg-[linear-gradient(90deg,_rgba(125,95,88,0.26),_transparent)] blur-md" />
                <div className="pointer-events-none absolute inset-y-6 right-3 w-6 rounded-full bg-[linear-gradient(270deg,_rgba(125,95,88,0.18),_transparent)] blur-md" />
              </>
            ) : null}

            {isSpreadMode ? (
              <div className="pointer-events-none absolute inset-y-10 left-1/2 hidden w-20 -translate-x-1/2 bg-[radial-gradient(circle,_rgba(0,0,0,0.24)_0%,_rgba(0,0,0,0.12)_20%,_rgba(0,0,0,0.04)_42%,_transparent_72%)] blur-[9px] lg:block dark:bg-[radial-gradient(circle,_rgba(0,0,0,0.58)_0%,_rgba(0,0,0,0.24)_22%,_rgba(0,0,0,0.08)_42%,_transparent_70%)]" />
            ) : null}

            <Document
              file={{ url: fileUrl }}
              onLoadSuccess={onLoadSuccess}
              onLoadError={onLoadError}
              onSourceError={onSourceError}
              loading={<ReaderState message="Rendering PDF..." compact />}
              error={<ReaderState message={errorMessage} compact isError />}
            >
              <div className={`relative flex justify-center gap-0 ${isSpreadMode ? 'items-stretch' : 'items-center'}`}>
                <BookLeaf side={isSpreadMode ? 'left' : 'single'} pageNumber={currentPage}>
                  <Page
                    pageNumber={currentPage}
                    renderAnnotationLayer
                    renderTextLayer
                    width={pageWidth}
                  />
                </BookLeaf>

                {isSpreadMode && secondaryPage ? (
                  <BookLeaf side="right" pageNumber={secondaryPage}>
                    <Page
                      pageNumber={secondaryPage}
                      renderAnnotationLayer
                      renderTextLayer
                      width={pageWidth}
                    />
                  </BookLeaf>
                ) : null}
              </div>
            </Document>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookLeaf({ side, pageNumber, children }) {
  return (
    <div
      className={`relative rounded-[24px] bg-white p-3 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04),0_24px_60px_rgba(75,49,42,0.12)] dark:bg-[#0c0c0c] md:p-5 ${
        side === 'left' ? 'origin-right' : side === 'right' ? 'origin-left' : ''
      }`}
    >
      <div className="pointer-events-none absolute inset-y-1 top-2 right-[-8px] hidden w-3 rounded-r-full bg-[linear-gradient(180deg,_rgba(210,210,210,0.95)_0%,_rgba(245,245,245,0.7)_100%)] lg:block" />
      {side === 'left' ? (
        <div className="pointer-events-none absolute inset-y-4 right-0 w-8 bg-[linear-gradient(270deg,_rgba(0,0,0,0.12),_transparent)] dark:bg-[linear-gradient(270deg,_rgba(255,255,255,0.06),_transparent)]" />
      ) : null}
      {side === 'right' ? (
        <div className="pointer-events-none absolute inset-y-4 left-0 w-8 bg-[linear-gradient(90deg,_rgba(0,0,0,0.12),_transparent)] dark:bg-[linear-gradient(90deg,_rgba(255,255,255,0.06),_transparent)]" />
      ) : null}

      {children}

      <div className="mt-4 text-center font-display text-sm tracking-[0.18em] text-stone-400 dark:text-stone-500">
        {pageNumber}
      </div>
    </div>
  );
}

function ReaderState({ message, isError = false, compact = false }) {
  return (
    <div
      className={`flex items-center justify-center rounded-[28px] border ${
        isError
          ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200'
          : 'border-stone-300 bg-white text-stone-700 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-200'
      } ${compact ? 'min-h-[220px]' : 'min-h-[60vh]'}`}
    >
      <p className="px-6 text-center text-sm font-medium">{message}</p>
    </div>
  );
}

export default ReaderCanvas;
