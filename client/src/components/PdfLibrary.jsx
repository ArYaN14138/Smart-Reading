import { Link } from 'react-router-dom';
import { BookOpen, Clock3, Trash2 } from 'lucide-react';

function PdfLibrary({ documents, onDelete, isDeletingId }) {
  return (
    <section className="rounded-[28px] bg-stone-950 p-8 text-stone-100 shadow-paper">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
            Library
          </p>
          <h2 className="mt-3 font-display text-3xl">Your uploaded PDFs</h2>
        </div>
        <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-stone-300">
          {documents.length} item{documents.length === 1 ? '' : 's'}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {documents.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm leading-6 text-stone-300">
            Your library is empty. Upload the first PDF and it will appear here.
          </div>
        ) : null}

        {documents.map((document) => (
          <article
            key={document._id}
            className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <h3 className="truncate text-xl font-semibold text-white">{document.title}</h3>
                <p className="mt-2 text-sm text-stone-300">{document.originalName}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-stone-400">
                  <span>{formatFileSize(document.size)}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3.5 w-3.5" />
                    {document.lastOpenedAt ? formatDate(document.lastOpenedAt) : 'Not opened yet'}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  to={`/reader/${document._id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-950 transition hover:bg-stone-100"
                >
                  <BookOpen className="h-4 w-4" />
                  Open reader
                </Link>

                <button
                  type="button"
                  onClick={() => onDelete(document._id)}
                  disabled={isDeletingId === document._id}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-stone-100 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Trash2 className="h-4 w-4" />
                  {isDeletingId === document._id ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function formatFileSize(sizeInBytes) {
  if (!sizeInBytes) {
    return '0 KB';
  }

  const sizeInMb = sizeInBytes / (1024 * 1024);

  if (sizeInMb >= 1) {
    return `${sizeInMb.toFixed(2)} MB`;
  }

  return `${(sizeInBytes / 1024).toFixed(0)} KB`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

export default PdfLibrary;
