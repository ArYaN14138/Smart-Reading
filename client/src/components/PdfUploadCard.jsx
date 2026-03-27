import { useRef, useState } from 'react';
import { Upload, FileText } from 'lucide-react';

function PdfUploadCard({ onUpload }) {
  const fileInputRef = useRef(null);
  const [title, setTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setSelectedFile(file || null);
    setError('');

    if (file && !title) {
      setTitle(file.name.replace(/\.pdf$/i, ''));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setError('Choose a PDF file first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('title', title.trim());

    setIsUploading(true);
    setError('');

    try {
      await onUpload(formData);
      setTitle('');
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="rounded-[28px] border border-stone-300/80 bg-white/85 p-8 shadow-paper">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">Upload</p>
          <h1 className="mt-3 font-display text-4xl">Add a PDF to your library</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">
            This uses Multer with protected routes, stores PDF metadata in MongoDB, and keeps the
            file URL ready for the reader.
          </p>
        </div>

        <div className="hidden rounded-3xl bg-stone-950 p-4 text-stone-100 lg:block">
          <Upload className="h-10 w-10" />
        </div>
      </div>

      <form className="mt-8 grid gap-5 md:grid-cols-[1fr_1fr_auto]" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Reader title</span>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Atomic Habits"
            className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-950 focus:bg-white"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">PDF file</span>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="block w-full rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-4 py-[0.82rem] text-sm text-stone-600 file:mr-4 file:rounded-full file:border-0 file:bg-stone-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
          />
        </label>

        <button
          type="submit"
          disabled={isUploading}
          className="mt-auto inline-flex h-[50px] items-center justify-center gap-2 rounded-2xl bg-stone-950 px-6 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Upload className="h-4 w-4" />
          {isUploading ? 'Uploading...' : 'Upload PDF'}
        </button>
      </form>

      <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50/80 px-4 py-3 text-sm text-stone-600">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          {selectedFile ? selectedFile.name : 'No file selected yet'}
        </div>
      </div>

      {error ? (
        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}
    </section>
  );
}

export default PdfUploadCard;
