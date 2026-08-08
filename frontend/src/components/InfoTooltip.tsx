import { useState, useRef, useEffect, type ReactNode } from 'react';
import { Info } from 'lucide-react';

export function InfoTooltip({ text, children }: { text: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <span className="relative inline-flex items-center" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center text-ink-400 hover:text-brand-500 transition-colors"
        aria-label="More information"
      >
        {children ?? <Info className="h-3.5 w-3.5" />}
      </button>
      {open && (
        <span className="absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-xl border border-ink-200 bg-white p-3 text-xs leading-relaxed text-ink-700 shadow-lift animate-scale-in">
          {text}
        </span>
      )}
    </span>
  );
}
