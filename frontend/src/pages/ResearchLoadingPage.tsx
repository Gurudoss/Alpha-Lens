import { useState, useEffect } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { generateReport, researchSteps } from '@/lib/research';

export function ResearchLoadingPage({ company }: { company: string }) {
  const { navigate } = useRouter();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    let stepIndex = 0;
    const interval = setInterval(() => {
      stepIndex++;
      if (stepIndex <= researchSteps.length) {
        setCurrentStep(stepIndex);
      } else {
        clearInterval(interval);
      }
    }, 1100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentStep < researchSteps.length) return;

    const saveReport = async () => {
      const report = generateReport(company);
      if (user) {
        const { data } = await supabase
          .from('research_reports')
          .insert({
            user_id: user.id,
            company_name: company,
            company_ticker: report.ticker,
            report_data: report,
          })
          .select('id')
          .single();
        navigate({ name: 'report', company, reportId: data?.id });
      } else {
        navigate({ name: 'report', company });
      }
    };

    const timer = setTimeout(saveReport, 600);
    return () => clearTimeout(timer);
  }, [currentStep, company, user, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-50 px-5">
      <div className="w-full max-w-md animate-fade-up">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink-900">{company}</h1>
          <p className="mt-2 text-sm text-ink-500">Preparing your research report</p>
        </div>

        <div className="mt-10 space-y-1">
          {researchSteps.map((step, i) => {
            const stepNum = i + 1;
            const isComplete = currentStep > stepNum;
            const isActive = currentStep === stepNum;
            const isPending = currentStep < stepNum;

            return (
              <div
                key={step}
                className={`flex items-center gap-3.5 rounded-xl px-4 py-3.5 transition-all duration-500 ${
                  isActive ? 'bg-white shadow-soft' : ''
                }`}
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                  {isComplete && (
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-500 animate-scale-in">
                      <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                    </div>
                  )}
                  {isActive && (
                    <Loader2 className="h-5 w-5 animate-spin text-brand-500" />
                  )}
                  {isPending && (
                    <div className="h-2 w-2 rounded-full border-2 border-ink-200" />
                  )}
                </div>
                <span
                  className={`text-sm transition-colors duration-300 ${
                    isComplete
                      ? 'text-ink-500 line-through decoration-ink-300'
                      : isActive
                        ? 'font-medium text-ink-900'
                        : 'text-ink-400'
                  }`}
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
