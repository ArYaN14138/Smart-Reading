import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { pdfjs } from 'react-pdf';
import { fetchPdfDocumentById } from '../api/pdfApi';
import { requestDictionary, requestExplanation } from '../api/aiApi';
import ReaderSelectionBar from '../components/ReaderSelectionBar';
import AIAssistantPanel from '../components/AIAssistantPanel';
import Toolbar from '../components/reader/Toolbar';
import Sidebar from '../components/reader/Sidebar';
import PDFViewer from '../components/reader/PDFViewer';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'react-pdf/node_modules/pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

function PDFViewerPage() {
  const { id } = useParams();
  const readerRef = useRef(null);
  const [documentData, setDocumentData] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1);
  const [fitMode, setFitMode] = useState('width');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [selectionPosition, setSelectionPosition] = useState(null);
  const [question, setQuestion] = useState('');
  const [aiResult, setAiResult] = useState(null);
  const [aiError, setAiError] = useState('');
  const [isAiBusy, setIsAiBusy] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [pdfError, setPdfError] = useState('');

  useEffect(() => {
    const loadDocument = async () => {
      setIsLoading(true);
      setError('');

      try {
        const response = await fetchPdfDocumentById(id);
        setDocumentData(response.document);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load this PDF.');
      } finally {
        setIsLoading(false);
      }
    };

    loadDocument();
  }, [id]);

  useEffect(() => {
    const handleSelectionChange = () => {
      const selection = window.getSelection();

      if (!selection || selection.isCollapsed || !selection.rangeCount) {
        setSelectionPosition(null);
        return;
      }

      const text = selection.toString().trim();
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      const anchorNode = selection.anchorNode;
      const withinReader = anchorNode && readerRef.current?.contains(anchorNode);

      if (withinReader && text && rect.width > 0) {
        setSelectedText(text);
        setSelectionPosition({
          x: rect.left + rect.width / 2,
          y: rect.top + window.scrollY,
        });
        setAiError('');
      } else {
        setSelectionPosition(null);
      }
    };

    const clearSelectionPopup = (event) => {
      const clickedInsideReader = readerRef.current?.contains(event.target);

      if (!clickedInsideReader) {
        setSelectionPosition(null);
      }
    };

    document.addEventListener('mouseup', handleSelectionChange);
    document.addEventListener('touchend', handleSelectionChange);
    document.addEventListener('mousedown', clearSelectionPopup);

    return () => {
      document.removeEventListener('mouseup', handleSelectionChange);
      document.removeEventListener('touchend', handleSelectionChange);
      document.removeEventListener('mousedown', clearSelectionPopup);
    };
  }, []);

  const handleDocumentLoad = ({ numPages: totalPages }) => {
    setNumPages(totalPages);
    setCurrentPage(1);
    setPdfError('');
  };

  const pageLabel = `Page ${currentPage} of ${numPages || '--'}`;

  const goPrevious = () => {
    setCurrentPage((page) => Math.max(page - 1, 1));
  };

  const goNext = () => {
    setCurrentPage((page) => Math.min(page + 1, numPages));
  };

  async function runAi(task) {
    setIsAiBusy(true);
    setAiError('');
    setIsAiPanelOpen(true);

    try {
      await task();
    } catch (err) {
      setAiError(err.response?.data?.message || 'AI request failed. Check server config and API key.');
    } finally {
      setIsAiBusy(false);
    }
  }

  const handleMeaning = async () => {
    await runAi(async () => {
      const response = await requestDictionary({ selectedText });
      setAiResult({ type: 'dictionary', data: response.data });
    });
  };

  const handleExplain = async () => {
    await runAi(async () => {
      const response = await requestExplanation({ selectedText, intent: 'explain' });
      setAiResult({ type: 'explanation', data: response.data });
    });
  };

  const handleAsk = async () => {
    await runAi(async () => {
      const response = await requestExplanation({
        selectedText,
        intent: 'question',
        question,
      });
      setAiResult({ type: 'explanation', data: response.data });
    });
  };

  if (isLoading) {
    return <FullscreenState message="Loading your reader..." />;
  }

  if (error) {
    return <FullscreenState message={error} isError />;
  }

  return (
    <div className="min-h-screen bg-neutral-100 transition-colors dark:bg-slate-900">
      <Toolbar
        title={documentData.title}
        pageLabel={pageLabel}
        scale={scale}
        fitMode={fitMode}
        onScaleDown={() => setScale((value) => Math.max(value - 0.1, 0.7))}
        onScaleUp={() => setScale((value) => Math.min(value + 0.1, 1.8))}
        onPrev={goPrevious}
        onNext={goNext}
        onFitModeChange={setFitMode}
        onToggleSidebar={() => setIsSidebarOpen((current) => !current)}
        onToggleAiPanel={() => setIsAiPanelOpen((current) => !current)}
      />

      <div className="grid xl:grid-cols-[264px_1fr] 2xl:grid-cols-[264px_1fr_380px]">
        <Sidebar
          documentData={documentData}
          numPages={numPages}
          currentPage={currentPage}
          onPageSelect={setCurrentPage}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <section className="relative">
          <PDFViewer
            fileUrl={documentData.fileUrl}
            currentPage={currentPage}
            scale={scale}
            fitMode={fitMode}
            onLoadSuccess={handleDocumentLoad}
            onLoadError={(loadError) => {
              setPdfError(loadError?.message || 'PDF rendering failed.');
            }}
            onSourceError={(sourceError) => {
              setPdfError(sourceError?.message || 'Unable to load PDF source.');
            }}
            errorMessage={pdfError || `PDF rendering failed. Source: ${documentData.fileUrl}`}
            readerRef={readerRef}
          />

          {pdfError ? (
            <div className="fixed bottom-6 left-1/2 z-40 w-[min(700px,calc(100vw-32px))] -translate-x-1/2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200">
              <p className="font-semibold">PDF diagnostic</p>
              <p className="mt-2 break-all">{pdfError}</p>
              <a
                href={documentData.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block font-semibold underline"
              >
                Open raw PDF URL
              </a>
            </div>
          ) : null}
        </section>

        <AIAssistantPanel
          selectedText={selectedText}
          question={question}
          onQuestionChange={setQuestion}
          onAsk={handleAsk}
          isBusy={isAiBusy}
          result={aiResult}
          error={aiError}
          isOpen={isAiPanelOpen}
          onClose={() => setIsAiPanelOpen(false)}
        />
      </div>

      <ReaderSelectionBar
        selectedText={selectedText}
        position={selectionPosition}
        onMeaning={handleMeaning}
        onExplain={handleExplain}
        isBusy={isAiBusy}
      />
    </div>
  );
}

function FullscreenState({ message, isError = false }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-100 px-6 dark:bg-slate-900">
      <div
        className={`rounded-xl border px-8 py-6 text-sm font-medium ${
          isError
            ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200'
            : 'border-black/8 bg-white text-neutral-700 dark:border-white/10 dark:bg-slate-950 dark:text-neutral-200'
        }`}
      >
        {message}
      </div>
    </div>
  );
}

export default PDFViewerPage;
