import { Bot, Languages, MessageSquareText, Sparkles } from 'lucide-react';

function AIAssistantPanel({
  selectedText,
  question,
  onQuestionChange,
  onAsk,
  isBusy,
  result,
  error,
  isOpen,
  onClose,
}) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/30 backdrop-blur-sm transition-opacity duration-300 2xl:hidden ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed right-0 top-[88px] z-40 h-[calc(100vh-88px)] w-[min(380px,100vw)] overflow-y-auto border-l border-black/8 bg-white/80 p-5 backdrop-blur-xl transition-transform duration-300 dark:border-white/10 dark:bg-[#0f172a]/92 2xl:static 2xl:w-auto 2xl:translate-x-0 ${
          isOpen ? 'translate-x-0' : 'translate-x-full 2xl:translate-x-0'
        }`}
      >
      <div className="flex items-start justify-between gap-3 rounded-xl bg-neutral-950 p-5 text-neutral-100 dark:bg-[#111827]">
        <div>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/10 p-2">
            <Bot className="h-5 w-5 text-amber-300" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-amber-300">AI Dictionary</p>
            <h2 className="mt-1 font-display text-2xl">Explain selected text</h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-stone-300">
          Select a word, sentence, or paragraph from the PDF. Only that selection is sent to the
          backend.
        </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-stone-200 transition hover:bg-white/10 2xl:hidden"
        >
          Close
        </button>
      </div>

      <div className="mt-6 rounded-xl border border-black/8 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
          Current selection
        </p>
        <p className="mt-3 min-h-[84px] text-sm leading-6 text-stone-700 dark:text-stone-200">
          {selectedText || 'Select text inside the reader to open the dictionary workflow.'}
        </p>
      </div>

      <div className="mt-6">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-200">
            Ask about selected text
          </span>
          <textarea
            value={question}
            onChange={(event) => onQuestionChange(event.target.value)}
            rows={4}
            placeholder="Explain this paragraph in very simple terms."
            className="w-full resize-none rounded-xl border border-black/8 bg-neutral-50 px-4 py-3 text-sm outline-none transition focus:border-neutral-950 focus:bg-white dark:border-white/10 dark:bg-slate-950 dark:text-neutral-100 dark:focus:border-slate-500"
          />
        </label>

        <button
          type="button"
          onClick={onAsk}
          disabled={isBusy || !selectedText || !question.trim()}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
        >
          <MessageSquareText className="h-4 w-4" />
          {isBusy ? 'Thinking...' : 'Ask AI'}
        </button>
      </div>

      {error ? (
        <div className="mt-6 rounded-[24px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200">
          {error}
        </div>
      ) : null}

      <div className="mt-6 rounded-xl border border-black/8 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
          Latest response
        </p>

        {!result ? (
          <p className="mt-4 text-sm leading-6 text-stone-600 dark:text-stone-300">
            Use the quick action popup or ask a custom question here.
          </p>
        ) : null}

        {result?.type === 'dictionary' ? (
          <div className="mt-4 space-y-4 text-sm leading-6 text-stone-700">
            <ResultCard
              title="Meaning in English"
              body={result.data.englishMeaning}
              icon={<Languages className="h-4 w-4" />}
            />
            <ResultCard title="Meaning in Hindi" body={result.data.hindiMeaning} />
            <ResultCard title="Simple explanation" body={result.data.simpleExplanation} />
            <ResultCard title="Example sentence" body={result.data.exampleSentence} />
          </div>
        ) : null}

        {result?.type === 'explanation' ? (
          <div className="mt-4">
            <div className="flex items-center gap-2 text-stone-800 dark:text-stone-100">
              <Sparkles className="h-4 w-4" />
              <h3 className="font-semibold">{result.data.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-700 dark:text-stone-200">
              {result.data.response}
            </p>
            {result.data.bullets?.length ? (
              <ul className="mt-4 space-y-2 text-sm leading-6 text-stone-700 dark:text-stone-200">
                {result.data.bullets.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
      </aside>
    </>
  );
}

function ResultCard({ title, body, icon }) {
  return (
    <div className="rounded-[20px] border border-stone-200 bg-stone-50 px-4 py-3 dark:border-stone-800 dark:bg-stone-950/60">
      <div className="flex items-center gap-2 text-stone-800 dark:text-stone-100">
        {icon}
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="mt-2 text-sm leading-6 text-stone-700 dark:text-stone-200">{body}</p>
    </div>
  );
}

export default AIAssistantPanel;
