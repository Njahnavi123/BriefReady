import React, { useEffect, useState } from 'react';

const STEPS = ['Raw Client Request', 'AI Requirement Extractor', 'Confidence Score Calculator', 'Structured Brief & Questions'];

// The backend does steps 2-4 in one request, so they are only ticked when it responds.
export function LiveAnalysis({ done }) {
  const [active, setActive] = useState(1);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return undefined;
    const highlight = setInterval(() => setActive((a) => (a % 3) + 1), 1200);
    const clock = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      clearInterval(highlight);
      clearInterval(clock);
    };
  }, [done]);

  return (
    <div role="status" className="rounded-2xl border border-[#22D3EE]/40 bg-[#071921] p-5 shadow-[0_0_40px_-12px_#22D3EE]">
      <p className="text-sm font-semibold text-[#F8FAFC]">
        {done ? 'Analysis complete. Opening your brief…' : `Analyzing your request… ${seconds}s`}
      </p>
      <ol className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-0">
        {STEPS.map((label, i) => {
          const complete = done || i === 0;
          const current = !complete && i === active;
          return (
            <li key={label} className="relative flex flex-1 items-center gap-3 sm:flex-col sm:text-center">
              {i > 0 && (
                <span aria-hidden="true" className={`absolute right-1/2 top-4 hidden h-0.5 w-full sm:block ${complete || current ? 'bg-[#22D3EE]' : 'bg-slate-700'} ${current ? 'motion-safe:animate-pulse' : ''}`} />
              )}
              <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${complete ? 'border-[#22D3EE] bg-[#22D3EE] text-[#071921]' : current ? 'border-[#22D3EE] bg-[#071921] text-[#22D3EE] shadow-[0_0_18px_#22D3EE] motion-safe:animate-pulse' : 'border-slate-700 bg-[#071921] text-slate-500'}`}>
                {complete ? '✓' : i + 1}
              </span>
              <span className="text-xs font-medium text-[#9DBBC0]">{label}</span>
            </li>
          );
        })}
      </ol>
      {seconds > 15 && !done && (
        <p className="mt-4 text-xs text-[#9DBBC0]">The server may be waking up. The first request can take about a minute.</p>
      )}
    </div>
  );
}
