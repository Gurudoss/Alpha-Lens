import { useState, useEffect } from 'react';
import { Check, ChevronRight, ExternalLink, Bookmark, BookmarkCheck, FileDown, ArrowLeft } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { InfoTooltip } from '@/components/InfoTooltip';
import { useRouter } from '@/lib/router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { generateReport, type ResearchReport, type Metric } from '@/lib/research';

export function ReportPage({ company, reportId }: { company: string; reportId?: string }) {
  const { navigate } = useRouter();
  const { user } = useAuth();
  const [report, setReport] = useState<ResearchReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [showFinancialDetails, setShowFinancialDetails] = useState(false);
  const [showAllNews, setShowAllNews] = useState(false);

  useEffect(() => {
    (async () => {
      if (reportId && user) {
        const { data } = await supabase
          .from('research_reports')
          .select('report_data')
          .eq('id', reportId)
          .maybeSingle();
        if (data?.report_data) {
          setReport(data.report_data as ResearchReport);
          setLoading(false);
          return;
        }
      }
      setReport(generateReport(company));
      setLoading(false);
    })();
  }, [company, reportId, user]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase
        .from('watchlist')
        .select('id')
        .eq('user_id', user.id)
        .eq('company_name', company)
        .maybeSingle();
      setInWatchlist(!!data);
    })();
  }, [user, company]);

  const toggleWatchlist = async () => {
    if (!user) return;
    if (inWatchlist) {
      await supabase.from('watchlist').delete().eq('user_id', user.id).eq('company_name', company);
      setInWatchlist(false);
    } else {
      await supabase.from('watchlist').insert({
        user_id: user.id,
        company_name: company,
        company_ticker: report?.ticker,
      });
      setInWatchlist(true);
    }
  };

  if (loading || !report) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-50">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-brand-500" />
      </div>
    );
  }

  const visibleNews = showAllNews ? report.news : report.news.slice(0, 3);

  return (
    <div className="min-h-screen bg-ink-50">
      <Navigation />

      <div className="mx-auto max-w-4xl px-5 py-8">
        {/* Back link */}
        <button
          onClick={() => navigate({ name: 'dashboard' })}
          className="mb-6 flex items-center gap-1.5 text-sm text-ink-500 transition-colors hover:text-ink-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to research
        </button>

        {/* Report header */}
        <div className="flex flex-col gap-4 border-b border-ink-200 pb-6 animate-fade-up sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink-900">
              {report.companyName.toUpperCase()}
              {report.ticker && (
                <span className="ml-3 align-middle text-base font-normal text-ink-400">{report.ticker}</span>
              )}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-sm text-ink-500">
              <Check className="h-3.5 w-3.5 text-accent-500" />
              Research completed · {report.completedDate}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleWatchlist}
              className={`flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-all ${
                inWatchlist
                  ? 'border-brand-200 bg-brand-50 text-brand-700'
                  : 'border-ink-200 bg-white text-ink-700 hover:bg-ink-50'
              }`}
            >
              {inWatchlist ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
              {inWatchlist ? 'Saved' : 'Save'}
            </button>
            <button
              onClick={() => setSaved(true)}
              className="flex items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-3.5 py-2 text-sm font-medium text-ink-700 transition-all hover:bg-ink-50"
            >
              <FileDown className="h-3.5 w-3.5" />
              PDF
            </button>
          </div>
        </div>

        {saved && (
          <div className="mt-3 rounded-lg border border-accent-500/20 bg-accent-500/5 px-3.5 py-2 text-sm text-accent-600 animate-fade-in">
            Report saved to your history.
          </div>
        )}

        {/* Company section */}
        <ReportSection title="Company" delay={0}>
          <p className="text-base leading-relaxed text-ink-700">{report.company.description}</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="section-label">Industry</p>
              <p className="mt-1 text-sm text-ink-700">{report.company.industry}</p>
            </div>
            <div>
              <p className="section-label">Products & Services</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {report.company.products.map((p) => (
                  <span key={p} className="rounded-md bg-ink-100 px-2 py-1 text-xs font-medium text-ink-600">{p}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-5">
            <p className="section-label">Competitors</p>
            <p className="mt-1 text-sm text-ink-700">{report.company.competitors.join(' · ')}</p>
          </div>
          <div className="mt-5">
            <p className="section-label">Important Business Information</p>
            <ul className="mt-2 space-y-1.5">
              {report.company.keyInfo.map((info) => (
                <li key={info} className="flex items-start gap-2 text-sm text-ink-600">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-400" />
                  {info}
                </li>
              ))}
            </ul>
          </div>
        </ReportSection>

        {/* Financials section */}
        <ReportSection title="Financials" delay={50}>
          <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
            {report.financials.headline.map((m) => (
              <MetricDisplay key={m.label} metric={m} />
            ))}
          </div>

          {showFinancialDetails && (
            <div className="mt-6 border-t border-ink-100 pt-5 animate-fade-in">
              <p className="section-label mb-3">Detailed Metrics</p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
                {report.financials.details.map((m) => (
                  <MetricDisplay key={m.label} metric={m} small />
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => setShowFinancialDetails(!showFinancialDetails)}
            className="mt-5 flex items-center gap-1 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
          >
            {showFinancialDetails ? 'Hide financial details' : 'View financial details'}
            <ChevronRight className={`h-3.5 w-3.5 transition-transform ${showFinancialDetails ? 'rotate-90' : ''}`} />
          </button>
        </ReportSection>

        {/* News section */}
        <ReportSection title="News" delay={100}>
          <div className="space-y-4">
            {visibleNews.map((item) => (
              <div key={item.headline} className="flex items-start gap-3">
                <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                  item.category === 'earnings' ? 'bg-brand-500' :
                  item.category === 'product' ? 'bg-accent-500' :
                  item.category === 'regulatory' ? 'bg-warning-500' :
                  'bg-ink-400'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-900">{item.headline}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-600">{item.summary}</p>
                  <div className="mt-1.5 flex items-center gap-2 text-xs text-ink-400">
                    <span>{item.source}</span>
                    <span>·</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {report.news.length > 3 && (
            <button
              onClick={() => setShowAllNews(!showAllNews)}
              className="mt-5 flex items-center gap-1 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
            >
              {showAllNews ? 'Show less' : 'View all news'}
              <ChevronRight className={`h-3.5 w-3.5 transition-transform ${showAllNews ? 'rotate-90' : ''}`} />
            </button>
          )}
        </ReportSection>

        {/* Research Summary section */}
        <ReportSection title="Research Summary" delay={150}>
          <p className="mb-5 text-sm leading-relaxed text-ink-500">
            A concise synthesis of the research above. This is not investment advice.
          </p>

          <div className="space-y-5">
            <SummaryGroup label="Business Strengths" items={report.summary.strengths} color="accent" />
            <SummaryGroup label="Financial Observations" items={report.summary.financialObservations} color="brand" />
            <SummaryGroup label="Recent Developments" items={report.summary.recentDevelopments} color="ink" />
            <SummaryGroup label="Major Risks" items={report.summary.risks} color="warning" />
            <SummaryGroup label="Areas for Further Research" items={report.summary.furtherResearch} color="ink" />
          </div>

          <div className="mt-6 rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-xs leading-relaxed text-ink-500">
            This report organizes publicly available information for research purposes. It does not constitute
            investment advice, a recommendation to buy or sell, or a price target. Always conduct your own
            research and consult a qualified professional before making investment decisions.
          </div>
        </ReportSection>

        {/* Sources section */}
        <ReportSection title="Sources" delay={200}>
          <div className="space-y-2">
            {report.sources.map((src) => (
              <a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-ink-100 bg-white px-4 py-3 transition-all hover:border-ink-200 hover:bg-ink-50"
              >
                <div>
                  <p className="text-sm font-medium text-ink-900">{src.name}</p>
                  <p className="mt-0.5 text-xs text-ink-400">{src.date}</p>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-ink-400" />
              </a>
            ))}
          </div>
        </ReportSection>
      </div>
    </div>
  );
}

function ReportSection({ title, children, delay }: { title: string; children: React.ReactNode; delay: number }) {
  return (
    <section
      className="border-b border-ink-200 py-8 animate-fade-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <h2 className="mb-5 font-serif text-xl font-semibold tracking-tight text-ink-900">{title}</h2>
      {children}
    </section>
  );
}

function MetricDisplay({ metric, small }: { metric: Metric; small?: boolean }) {
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <p className={`section-label ${small ? '' : ''}`}>{metric.label}</p>
        {metric.explain && <InfoTooltip text={metric.explain} />}
      </div>
      <p className={`mt-1 font-serif font-semibold text-ink-900 ${small ? 'text-lg' : 'text-2xl'}`}>
        {metric.value}
      </p>
    </div>
  );
}

function SummaryGroup({ label, items, color }: { label: string; items: string[]; color: 'accent' | 'brand' | 'ink' | 'warning' }) {
  const dotColor = {
    accent: 'bg-accent-500',
    brand: 'bg-brand-500',
    ink: 'bg-ink-400',
    warning: 'bg-warning-500',
  }[color];

  return (
    <div>
      <p className="section-label mb-2">{label}</p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
