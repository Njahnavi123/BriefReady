import React, { useEffect, useState } from 'react';
import { AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import { Button, Card } from '@/components/ui/primitives';

export function ErrorBanner({ message, onRetry, className }) {
  return (
    <Card
      className={`border-red-500/35 bg-red-500/10 p-4 shadow-none ${className || ''}`}
      role="alert"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <div>
            <p className="text-sm font-medium text-red-200">Something went wrong</p>
            <p className="mt-0.5 text-sm text-red-300/90">{message}</p>
          </div>
        </div>
        {onRetry && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRetry}
            className="border-red-500/40 bg-[#082026] text-red-200 hover:bg-red-500/15 shrink-0 self-start sm:self-center"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </Button>
        )}
      </div>
    </Card>
  );
}

export function AnalyzingBanner({
  title = 'Analyzing client request…',
  subtitle = 'Extracting confirmed facts, flagging vague wording, and scoring risk. First analysis can take over a minute while the service wakes up.',
}) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const step =
    elapsed < 6
      ? 'Sending request to backend…'
      : elapsed < 18
      ? 'Extracting requirements and verifying exact quotes…'
      : elapsed < 40
      ? 'Checking vague terms, contradictions, and risk score…'
      : 'Still working — free-tier cold start or model response can take a minute…';

  return (
    <Card className="border-indigo-500/35 bg-indigo-500/10 p-5 shadow-none">
      <div className="flex items-start gap-3.5">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-500/40 bg-[#082026] text-indigo-400">
          <Loader2 className="h-4 w-4 animate-spin" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[#F8FAFC]">{title}</p>
            <span className="text-xs font-medium text-indigo-300 tabular-nums">
              {elapsed}s elapsed
            </span>
          </div>
          <p className="mt-1 text-sm text-[#9DBBC0]">{subtitle}</p>
          <div className="mt-3 flex items-center gap-2 text-xs font-medium text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse-soft" />
            <span>{step}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
