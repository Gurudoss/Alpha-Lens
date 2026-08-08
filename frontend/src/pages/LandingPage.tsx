import { useState } from 'react';
import { ArrowRight, FileText, Search, ShieldCheck, Clock } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useRouter } from '@/lib/router';

export function LandingPage() {
  const { navigate } = useRouter();
  const [hovered, setHovered] = useState(false);

  return (
    <div className="min-h-screen bg-ink-50">
      {/* Top bar */}
      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate({ name: 'login' })}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:text-ink-900"
          >
            Log in
          </button>
          <button
            onClick={() => navigate({ name: 'signup' })}
            className="rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-ink-800"
          >
            Get started
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-xs font-medium text-ink-600 shadow-soft animate-fade-in">
          <span className="flex h-1.5 w-1.5 rounded-full bg-accent-500" />
          AI-powered research, not investment advice
        </div>
        <h1 className="mx-auto mt-7 max-w-3xl font-serif text-5xl font-semibold leading-[1.1] tracking-tight text-ink-900 sm:text-6xl animate-fade-up">
          Research a company in minutes,
          <br />
          <span className="text-ink-500">not hours.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-600 animate-fade-up">
          Company information, financials, and important news — organized into one clear AI research report.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up">
          <button
            onClick={() => navigate({ name: 'signup' })}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-6 py-3.5 text-base font-medium text-white transition-all hover:bg-ink-800 hover:shadow-lift sm:w-auto"
          >
            Start Researching
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={() => navigate({ name: 'signup' })}
            className="w-full rounded-xl border border-ink-200 bg-white px-6 py-3.5 text-base font-medium text-ink-700 transition-all hover:border-ink-300 hover:bg-ink-50 sm:w-auto"
          >
            See how it works
          </button>
        </div>
      </section>

      {/* Report preview */}
      <section className="mx-auto max-w-5xl px-5 pb-20">
        <div
          className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-lift animate-fade-up"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Preview header */}
          <div className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">Research Report</p>
              <p className="mt-0.5 font-serif text-xl font-semibold text-ink-900">Apple Inc.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg border border-ink-200 px-3 py-1.5 text-xs font-medium text-ink-600">Save</span>
              <span className="rounded-lg border border-ink-200 px-3 py-1.5 text-xs font-medium text-ink-600">PDF</span>
            </div>
          </div>

          <div className="grid gap-px bg-ink-100 sm:grid-cols-2">
            {/* Company section */}
            <div className="bg-white p-6">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-brand-500" />
                <h3 className="text-sm font-semibold text-ink-900">Company</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, and wearables. Known for its integrated hardware-software ecosystem.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {['iPhone', 'Mac', 'iPad', 'Services'].map((p) => (
                  <span key={p} className="rounded-md bg-ink-100 px-2 py-1 text-xs font-medium text-ink-600">{p}</span>
                ))}
              </div>
            </div>

            {/* Financials section */}
            <div className="bg-white p-6">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-ink-900">Financials</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3">
                {[
                  ['Revenue', '$394B'],
                  ['Net Income', '$93B'],
                  ['Operating Margin', '31%'],
                  ['Free Cash Flow', '$108B'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs text-ink-500">{label}</p>
                    <p className="mt-0.5 font-serif text-lg font-semibold text-ink-900">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* News section */}
            <div className="bg-white p-6">
              <h3 className="text-sm font-semibold text-ink-900">News</h3>
              <div className="mt-3 space-y-3">
                {[
                  'Quarterly results released',
                  'New product announcement',
                  'Regulatory development',
                ].map((headline) => (
                  <div key={headline} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    <p className="text-sm text-ink-600">{headline}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Research Summary section */}
            <div className="bg-white p-6">
              <h3 className="text-sm font-semibold text-ink-900">Research Summary</h3>
              <div className="mt-3 space-y-2.5">
                {[
                  'Strong ecosystem lock-in and brand loyalty',
                  'Services revenue growing as higher-margin complement',
                  'Regulatory scrutiny on App Store practices',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                    <p className="text-sm text-ink-600">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-ink-200 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <h2 className="text-center font-serif text-3xl font-semibold tracking-tight text-ink-900">
            How it works
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              { icon: Search, title: 'Search a company', desc: 'Enter any public company name. Our AI gets to work immediately.' },
              { icon: Clock, title: 'AI research in progress', desc: 'We organize company info, financials, and news while you wait — calmly.' },
              { icon: ShieldCheck, title: 'Get a clear report', desc: 'One structured report with sources you can trace. Save it, return to it.' },
            ].map((step) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-100">
                  <step.icon className="h-5 w-5 text-ink-700" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
          <Logo size="sm" />
          <p className="text-xs text-ink-400">
            Veritas is a research tool, not an investment advisor. Not financial advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
