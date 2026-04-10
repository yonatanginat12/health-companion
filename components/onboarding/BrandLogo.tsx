export function BrandLogo({ id, size = 40 }: { id: string; size?: number }) {
  const s = size
  const logos: Record<string, React.ReactNode> = {
    apple: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="apple-grad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f97316" />
            <stop offset="1" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill="url(#apple-grad)" />
        {/* Apple logo path — bitten apple silhouette */}
        <path
          d="M24.5 8.5c.4-1.2 1.5-2 2.7-2.2.1 1.3-.4 2.6-1.1 3.5-.8 1-2 1.7-3.2 1.6-.2-1.3.5-2.7 1.6-2.9zM28.5 20.8c0-3.1 2.5-4.6 2.6-4.7-1.4-2.1-3.6-2.3-4.4-2.4-1.9-.2-3.7 1.1-4.6 1.1-1 0-2.5-1.1-4.1-1.1-2.1.1-4 1.2-5.1 3.1-2.2 3.8-.6 9.4 1.6 12.5 1 1.5 2.3 3.2 3.9 3.1 1.6-.1 2.2-1 4.1-1s2.5 1 4.2.9c1.7 0 2.8-1.5 3.8-3 1.2-1.7 1.7-3.4 1.7-3.5-.1 0-3.7-1.4-3.7-5z"
          fill="white"
          fillOpacity="0.95"
        />
      </svg>
    ),
    fitbit: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#00B0B9" />
        {/* Fitbit icon: 3 columns of dots */}
        <circle cx="14" cy="14" r="2.5" fill="white" fillOpacity="0.6" />
        <circle cx="20" cy="14" r="2.5" fill="white" fillOpacity="0.8" />
        <circle cx="26" cy="14" r="2.5" fill="white" fillOpacity="0.6" />
        <circle cx="14" cy="20" r="2.5" fill="white" fillOpacity="0.8" />
        <circle cx="20" cy="20" r="2.5" fill="white" />
        <circle cx="26" cy="20" r="2.5" fill="white" fillOpacity="0.8" />
        <circle cx="14" cy="26" r="2.5" fill="white" fillOpacity="0.6" />
        <circle cx="20" cy="26" r="2.5" fill="white" fillOpacity="0.8" />
        <circle cx="26" cy="26" r="2.5" fill="white" fillOpacity="0.6" />
      </svg>
    ),
    garmin: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#007DC5" />
        {/* Garmin stylized G */}
        <path
          d="M24 15a8 8 0 1 0 0 10M24 20h-4"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
    withings: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#00AEF0" />
        {/* Withings W */}
        <path
          d="M9 13l4.5 14 3.5-9 3.5 9L25 13"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
    epic: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#CC0000" />
        {/* Epic E letterform */}
        <path
          d="M13 12h14M13 20h10M13 28h14"
          stroke="white"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <line x1="13" y1="12" x2="13" y2="28" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
    kaiser: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#003087" />
        {/* KP monogram */}
        <text x="7" y="26" fontFamily="Georgia,serif" fontSize="17" fontWeight="700" fill="white">KP</text>
      </svg>
    ),
    commonspirit: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#003478" />
        {/* Cross / plus mark */}
        <rect x="18" y="9" width="4" height="22" rx="2" fill="white" />
        <rect x="9" y="18" width="22" height="4" rx="2" fill="white" />
      </svg>
    ),
    quest: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="10" fill="#006BA6" />
        {/* Quest Q */}
        <circle cx="20" cy="19" r="7" stroke="white" strokeWidth="2.5" fill="none" />
        <line x1="24.5" y1="23.5" x2="29" y2="28" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  }

  return <>{logos[id] ?? <div style={{ width: s, height: s }} className="rounded-xl bg-slate-100" />}</>
}
