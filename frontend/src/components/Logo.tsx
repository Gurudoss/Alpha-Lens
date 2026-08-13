export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dims = { sm: 28, md: 32, lg: 40 }[size];
  const text = { sm: 'text-base', md: 'text-lg', lg: 'text-2xl' }[size];

  return (
    <div className="flex items-center gap-2.5">
      <svg width={dims} height={dims} viewBox="0 0 40 40" fill="none" className="shrink-0">
        <rect width="40" height="40" rx="10" fill="#161b26" />
        <path
          d="M12 14.5L20 10L28 14.5V25.5L20 30L12 25.5V14.5Z"
          stroke="#59a4ff"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M20 18.5V25.5" stroke="#59a4ff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="16" r="1.8" fill="#59a4ff" />
      </svg>
      <span className={`font-serif font-semibold tracking-tight text-ink-900 ${text}`}>AlphaLens</span>
    </div>
  );
}
