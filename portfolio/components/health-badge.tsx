'use client';

import { useEffect, useState } from 'react';

const HEALTHCHECK = 'https://healthcheck.matthewengineering.com';

// Same badge as in ChainEdge's header: "Live", or "Degraded" while neo, the home server most sites run
// on, is down (this site isn't on it). Grey until the first answer, or if there is none. Opens the
// healthcheck page.
const LOOK = {
  live: { word: 'Live', title: 'All servers are up', color: 'border-emerald-600/30 bg-emerald-500/10 text-emerald-700' },
  degraded: { word: 'Degraded', title: 'Some sites are offline', color: 'border-amber-600/30 bg-amber-500/10 text-amber-700' },
  unknown: { word: '…', title: 'Status unknown', color: 'border-slate-500/30 bg-slate-500/10 text-slate-600' },
};

export default function HealthBadge() {
  const [up, setUp] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => {
      if (document.hidden) return;
      fetch(`${HEALTHCHECK}/status.json`, { cache: 'no-store', signal: AbortSignal.timeout(8000) })
        .then(async (r) => setUp(r.ok ? (await r.json()).up : null))
        .catch(() => setUp(null));
    };
    check();
    const timer = setInterval(check, 30_000);
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  const { word, title, color } = LOOK[up === null ? 'unknown' : up ? 'live' : 'degraded'];
  return (
    <a href={HEALTHCHECK} target="_blank" rel="noopener noreferrer" title={title} aria-label={`${word}: ${title}. Open the healthcheck page`} className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium hover:brightness-90 ${color}`}>
      <svg className={`h-2.5 w-2.5 ${up ? 'animate-pulse' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
      </svg>
      {word}
    </a>
  );
}
