import { BookMarked, ShieldCheck, Sparkles } from 'lucide-react';

function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(140deg,_#171411_0%,_#201c17_32%,_#f1e7d7_32%,_#f1e7d7_100%)] px-6 py-10 text-ink">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[32px] bg-stone-950 p-8 text-stone-100 shadow-paper lg:p-12">
          <div className="mb-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
            <BookMarked className="h-4 w-4 text-amber-300" />
            Production-focused MERN build
          </div>

          <h1 className="max-w-xl font-display text-4xl leading-tight lg:text-5xl">
            Build a PDF reading experience that feels calm, intelligent, and usable.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-stone-300">
            This first step sets the foundation: secure authentication, clean routing, and a
            scalable project structure for uploads, annotations, and AI.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <FeatureCard
              icon={<ShieldCheck className="h-5 w-5 text-emerald-300" />}
              title="Secure auth"
              description="JWT-based login flow and protected routes."
            />
            <FeatureCard
              icon={<Sparkles className="h-5 w-5 text-amber-300" />}
              title="AI-ready"
              description="Backend structure prepared for OpenAI routes."
            />
            <FeatureCard
              icon={<BookMarked className="h-5 w-5 text-sky-300" />}
              title="Reader-first UI"
              description="A calm book-like base visual language."
            />
          </div>
        </section>

        <section className="rounded-[32px] border border-stone-200 bg-white/90 p-8 shadow-paper backdrop-blur lg:p-10">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Step 1
            </p>
            <h2 className="mt-3 font-display text-3xl">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">{subtitle}</p>
          </div>

          {children}

          {footer ? <div className="mt-8 border-t border-stone-200 pt-6">{footer}</div> : null}
        </section>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-3">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-stone-400">{description}</p>
    </div>
  );
}

export default AuthShell;
