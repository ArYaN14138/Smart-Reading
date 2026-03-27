import { useEffect, useState } from 'react';
import { deletePdfDocument, fetchPdfDocuments, uploadPdfDocument } from '../api/pdfApi';
import PdfUploadCard from '../components/PdfUploadCard';
import PdfLibrary from '../components/PdfLibrary';

function DashboardPage() {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState('');

  useEffect(() => {
    const loadDocuments = async () => {
      setIsLoading(true);
      setError('');

      try {
        const response = await fetchPdfDocuments();
        setDocuments(response.documents);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load your library.');
      } finally {
        setIsLoading(false);
      }
    };

    loadDocuments();
  }, []);

  const handleUpload = async (formData) => {
    const response = await uploadPdfDocument(formData);
    setDocuments((current) => [response.document, ...current]);
  };

  const handleDelete = async (id) => {
    setDeletingId(id);

    try {
      await deletePdfDocument(id);
      setDocuments((current) => current.filter((document) => document._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete this PDF.');
    } finally {
      setDeletingId('');
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-[28px] border border-stone-300/80 bg-white/80 p-8 text-stone-700 shadow-paper">
        Loading your library...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-[28px] border border-rose-200 bg-rose-50 px-6 py-4 text-sm text-rose-700 shadow-paper">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <PdfUploadCard onUpload={handleUpload} />
        <PdfLibrary documents={documents} onDelete={handleDelete} isDeletingId={deletingId} />
      </div>
    </div>
  );
}

export default DashboardPage;
