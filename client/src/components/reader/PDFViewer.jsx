import { useEffect, useMemo, useRef, useState } from 'react';
import { Document, Page } from 'react-pdf';

function PDFViewer({
  fileUrl,
  currentPage,
  scale,
  fitMode,
  onLoadSuccess,
  onLoadError,
  onSourceError,
  errorMessage,
  readerRef,
}) {
  const stageRef = useRef(null);
  const [stageWidth, setStageWidth] = useState(0);
  const file = useMemo(() => ({ url: fileUrl }), [fileUrl]);

  useEffect(() => {
    if (!stageRef.current) {
      return undefined;
    }

    const observer = new ResizeObserver(([entry]) => {
      setStageWidth(entry.contentRect.width);
    });

    observer.observe(stageRef.current);

    return () => observer.disconnect();
  }, []);

  const pageWidth = useMemo(() => {
    if (!stageWidth) {
      return 760;
    }

    const sidePadding = stageWidth < 768 ? 40 : 96;
    const availableWidth = Math.max(stageWidth - sidePadding, 260);
    const fitBase = fitMode === 'page' ? availableWidth * 0.82 : availableWidth;
    const scaled = fitBase * scale;

    return Math.floor(Math.max(Math.min(scaled, 1100), 260));
  }, [fitMode, scale, stageWidth]);

  return (
    <div ref={stageRef} className="reader-stage h-[calc(100vh-88px)] overflow-auto px-4 py-6 md:px-8">
      <div className="mx-auto flex min-h-full max-w-[1280px] items-start justify-center">
        <div
          ref={readerRef}
          className="w-full rounded-xl border border-black/8 bg-white/70 p-4 shadow-[0_10px_30px_rgba(15,23,42,0.05)] glass-surface dark:border-white/10 dark:bg-white/5"
        >
          <div className="rounded-xl bg-neutral-100 p-4 dark:bg-slate-950 md:p-8">
            <Document
              file={file}
              onLoadSuccess={onLoadSuccess}
              onLoadError={onLoadError}
              onSourceError={onSourceError}
              loading={<ViewerState message="Rendering PDF..." compact />}
              error={<ViewerState message={errorMessage} compact isError />}
            >
              <div className="flex justify-center">
                <div className="rounded-xl bg-white p-3 shadow-[0_20px_48px_rgba(15,23,42,0.10)] dark:bg-neutral-950 md:p-4">
                  <Page
                    pageNumber={currentPage}
                    renderAnnotationLayer
                    renderTextLayer
                    width={pageWidth}
                  />
                </div>
              </div>
            </Document>
          </div>
        </div>
      </div>
    </div>
  );
}

function ViewerState({ message, isError = false, compact = false }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border ${
        isError
          ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200'
          : 'border-black/8 bg-white text-neutral-700 dark:border-white/10 dark:bg-neutral-950 dark:text-neutral-200'
      } ${compact ? 'min-h-[220px]' : 'min-h-[60vh]'}`}
    >
      <p className="px-6 text-center text-sm font-medium">{message}</p>
    </div>
  );
}

export default PDFViewer;
