import React from 'react';
import { cn } from '@/lib/utils';

export function ConfidenceRing({ value = 0, size = 96, strokeWidth = 8, className }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const strokeColor =
    clamped >= 75 ? '#059669' : clamped >= 45 ? '#D97706' : '#DC2626';

  return (
    <div
      className={cn('relative inline-flex items-center justify-center shrink-0', className)}
      style={{ width: size, height: size }}
      aria-label={`Confidence score ${clamped} percent`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 600ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn(
            'font-semibold tracking-tight text-slate-900 tabular-nums leading-none',
            size <= 48 ? 'text-[11px]' : size <= 72 ? 'text-sm' : 'text-xl'
          )}
        >
          {clamped}%
        </span>
        {size >= 84 && (
          <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-slate-500">
            Confidence
          </span>
        )}
      </div>
    </div>
  );
}
