'use client';

import { useEffect, useState } from 'react';

const HEALTHCHECK = 'https://healthcheck.matthewengineering.com';

// A switch that shows whether neo, the home server most sites run on, is up. It only shows the
// status; clicking it opens the healthcheck page. Grey until the first answer, or if there is none.
export default function HealthSwitch() {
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

  const word = up === null ? '…' : up ? 'On' : 'Off';
  const label = up === null ? 'Server status unknown' : up ? 'Servers are on' : 'Servers are off';
  return (
    <a href={HEALTHCHECK} target="_blank" rel="noopener noreferrer" title={label} aria-label={`${label}. Open the healthcheck page`} className="flex items-center gap-1.5 hover:text-black">
      Health
      <span className={`flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${up === null ? 'bg-gray-400' : up ? 'bg-green-600' : 'bg-red-600'}`}>
        <span className={`h-3 w-3 rounded-full bg-white transition-transform ${up ? 'translate-x-3' : ''}`} />
      </span>
      <span className="w-6">{word}</span>
    </a>
  );
}
