import React, { useMemo } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleSlash,
  Gauge,
  HelpCircle,
  LayoutGrid,
  Quote,
  ScanSearch,
  ShieldAlert,
} from 'lucide-react';
import { Badge, Card } from '@/components/ui/primitives';
import { ConfidenceRing } from '@/components/ConfidenceRing';
import {
  BRIEF_FIELDS,
  buildHighlightedSegments,
  cn,
  fieldStatusStyles,
  formatFieldLabel,
  riskStyles,
} from '@/lib/utils';

function HighlightedText({ text, entries }) {
  const segments = useMemo(
    () => buildHighlightedSegments(text, entries),
    [text, entries]
  );

  return (
    <p className="whitespace-pre-wrap text-[14.5px] leading-[1.8] text-slate-200">
      {segments.map((seg, i) => {
        if (!seg.type) return <React.Fragment key={i}>{seg.text}</React.Fragment>;
        const cls =
          seg.type === 'contradiction'
            ? 'hl-contradiction'
            : seg.type === 'unclear'
            ? 'hl-unclear'
            : 'hl-confirmed';
        return (
          <mark key={i} className={cls} title={seg.title || undefined}>
            {seg.text}
          </mark>
        );
      })}
    </p>
  );
}

function StatusIcon({ status, className }) {
  if (status === 'confirmed') {
    return <CheckCircle2 className={cn('h-3.5 w-3.5 text-emerald-400', className)} />;
  }
  if (status === 'unclear') {
    return <HelpCircle className={cn('h-3.5 w-3.5 text-amber-400', className)} />;
  }
  return <CircleSlash className={cn('h-3.5 w-3.5 text-red-400', className)} />;
}

export default function AnalysisTab({ project }) {
  const analysis = project.analysis || {};
  const items = Array.isArray(analysis.items) ? analysis.items : [];
  const fields = analysis.fields || {};
  const vagueTerms = Array.isArray(analysis.vague_terms) ? analysis.vague_terms : [];
  const contradictions = Array.isArray(analysis.contradictions)
    ? analysis.contradictions
    : [];
  const risk = analysis.risk || { score: 0, level: 'Low', reasons: [] };
  const riskReasons = Array.isArray(risk.reasons) ? risk.reasons : [];
  const confidence = Number(analysis.confidence) || 0;
  const replies = Array.isArray(project.replies) ? project.replies : [];

  const confirmedItems = items.filter((i) => i.status === 'confirmed');
  const unclearItems = items.filter((i) => i.status === 'unclear');
  const missingFields = BRIEF_FIELDS.filter(
    (f) => (fields[f] || 'missing') === 'missing'
  );

  const highlightEntries = useMemo(() => {
    const list = [];
    for (const item of items) {
      if (item.quote) {
        list.push({
          quote: item.quote,
          type: item.status === 'confirmed' ? 'confirmed' : 'unclear',
          title: `${formatFieldLabel(item.field)} (${item.status})`,
        });
      }
    }
    for (const c of contradictions) {
      if (c.quote_a) {
        list.push({
          quote: c.quote_a,
          type: 'contradiction',
          title: `Contradiction: ${c.note || 'Conflicting requirement'}`,
        });
      }
      if (c.quote_b) {
        list.push({
          quote: c.quote_b,
          type: 'contradiction',
          title: `Contradiction: ${c.note || 'Conflicting requirement'}`,
        });
      }
    }
    return list;
  }, [items, contradictions]);

  const rStyle = riskStyles(risk.level);

  return (
    <div className="space-y-6">
      {/* 5 Summary cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Card className="border-t-[3px] border-t-emerald-500 p-4 transition-shadow hover:shadow-card-hover">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Confirmed
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-[#F8FAFC]">
            {confirmedItems.length}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">Verified quotes</p>
        </Card>

        <Card className="border-t-[3px] border-t-amber-500 p-4 transition-shadow hover:shadow-card-hover">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Unclear
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/35 bg-amber-500/15 text-amber-400">
              <HelpCircle className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-[#F8FAFC]">
            {unclearItems.length}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">Needs specifics</p>
        </Card>

        <Card className="border-t-[3px] border-t-red-500 p-4 transition-shadow hover:shadow-card-hover">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-red-300">
              Missing
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-red-500/35 bg-red-500/15 text-red-400">
              <CircleSlash className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-[#F8FAFC]">
            {missingFields.length}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">Of 10 fields</p>
        </Card>

        <Card
          className={cn(
            'border-t-[3px] p-4 transition-shadow hover:shadow-card-hover',
            risk.level === 'High'
              ? 'border-t-red-500'
              : risk.level === 'Medium'
              ? 'border-t-amber-500'
              : 'border-t-emerald-500'
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <span className={cn('text-xs font-semibold uppercase tracking-wider', rStyle.text)}>
              Risk
            </span>
            <div
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-lg border',
                rStyle.soft
              )}
            >
              <ShieldAlert className={cn('h-4 w-4', rStyle.text)} />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <p className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">
              {risk.level}
            </p>
            <span className="text-xs font-medium tabular-nums text-[#94A3B8]">
              {risk.score} pts
            </span>
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            {riskReasons.length} {riskReasons.length === 1 ? 'reason' : 'reasons'}
          </p>
        </Card>

        <Card className="col-span-2 sm:col-span-1 border-t-[3px] border-t-[#6366F1] p-4 transition-shadow hover:shadow-card-hover">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
              Confidence
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
              <Gauge className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-[#F8FAFC]">
            {confidence}%
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">Rule-based score</p>
        </Card>
      </div>

      {/* Confidence Ring + Risk reasons */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="flex flex-col items-center justify-center p-6 sm:flex-row sm:justify-start sm:gap-6 lg:col-span-4">
          <ConfidenceRing value={confidence} size={104} strokeWidth={9} />
          <div className="mt-4 text-center sm:mt-0 sm:text-left">
            <h2 className="text-sm font-semibold text-[#F8FAFC]">
              Brief confidence
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
              Computed from the 10 brief fields verified against exact quotes from the request.
            </p>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-xl border',
                  rStyle.soft
                )}
              >
                <ShieldAlert className={cn('h-4 w-4', rStyle.text)} />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[#F8FAFC]">
                  Risk breakdown
                </h2>
                <p className="text-xs text-[#94A3B8]">
                  Total score:{' '}
                  <span className="font-semibold tabular-nums text-[#F8FAFC]">
                    {risk.score} pts
                  </span>
                </p>
              </div>
            </div>
            <Badge className={cn('px-3 py-1 text-xs font-semibold gap-1.5', rStyle.badge)}>
              <span className={cn('h-1.5 w-1.5 rounded-full', rStyle.dot)} />
              {risk.level} Risk
            </Badge>
          </div>

          {riskReasons.length === 0 ? (
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
              No risk penalties triggered. Requirements look well defined.
            </div>
          ) : (
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {riskReasons.map((r, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0B1220] px-3.5 py-2.5 text-sm"
                >
                  <span className="text-slate-200">{r.reason}</span>
                  <span
                    className={cn(
                      'shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold tabular-nums',
                      rStyle.badge
                    )}
                  >
                    +{r.points} {r.points === 1 ? 'pt' : 'pts'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {/* Original request (always visible with highlighted quotes) */}
      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0D1322] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
              <Quote className="h-3.5 w-3.5" />
            </div>
            <h2 className="text-sm font-semibold text-[#F8FAFC]">
              Original request
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Confirmed quote
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5 text-amber-400" />
              Unclear quote
            </span>
            {contradictions.length > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
                Contradiction
              </span>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-4 sm:p-5">
            <HighlightedText
              text={project.request_text}
              entries={highlightEntries}
            />
          </div>

          {replies.length > 0 && (
            <div className="space-y-2 border-t border-slate-800 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                Client replies included in this analysis ({replies.length})
              </p>
              <div className="space-y-2">
                {replies.map((reply, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-teal-500/30 bg-teal-500/10 px-4 py-3"
                  >
                    <p className="mb-1 text-[11px] font-semibold text-teal-300">
                      Reply #{idx + 1}
                    </p>
                    <HighlightedText text={reply} entries={highlightEntries} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Confirmed / Unclear / Missing columns */}
      <section aria-label="Requirement breakdown">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Confirmed column */}
          <Card className="flex flex-col overflow-hidden border-emerald-500/30">
            <div className="flex items-center justify-between border-b border-emerald-500/25 bg-emerald-500/15 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <h3 className="text-sm font-semibold text-emerald-200">
                  Confirmed
                </h3>
              </div>
              <span className="rounded-full border border-emerald-500/40 bg-[#0B1220] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-emerald-300">
                {confirmedItems.length}
              </span>
            </div>
            <div className="flex-1 space-y-3 p-4">
              {confirmedItems.length === 0 ? (
                <p className="py-4 text-center text-xs text-[#94A3B8]">
                  No requirements confirmed yet.
                </p>
              ) : (
                confirmedItems.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                      {formatFieldLabel(item.field)}
                    </span>
                    <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                      {item.value}
                    </p>
                    {item.quote && (
                      <blockquote className="mt-2 border-l-2 border-emerald-400 pl-2.5 text-xs italic text-[#94A3B8]">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    )}
                    {item.reason && (
                      <p className="mt-2 text-xs text-slate-400">{item.reason}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Unclear column */}
          <Card className="flex flex-col overflow-hidden border-amber-500/30">
            <div className="flex items-center justify-between border-b border-amber-500/25 bg-amber-500/15 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-amber-400" />
                <h3 className="text-sm font-semibold text-amber-200">Unclear</h3>
              </div>
              <span className="rounded-full border border-amber-500/40 bg-[#0B1220] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-amber-300">
                {unclearItems.length}
              </span>
            </div>
            <div className="flex-1 space-y-3 p-4">
              {unclearItems.length === 0 ? (
                <p className="py-4 text-center text-xs text-[#94A3B8]">
                  No unclear statements flagged.
                </p>
              ) : (
                unclearItems.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-3.5"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      {formatFieldLabel(item.field)}
                    </span>
                    <p className="mt-1 text-sm font-medium text-[#F8FAFC]">
                      {item.value}
                    </p>
                    {item.quote && (
                      <blockquote className="mt-2 border-l-2 border-amber-400 pl-2.5 text-xs italic text-[#94A3B8]">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    )}
                    {item.reason && (
                      <p className="mt-2 text-xs text-amber-200/90">{item.reason}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Missing column */}
          <Card className="flex flex-col overflow-hidden border-red-500/30">
            <div className="flex items-center justify-between border-b border-red-500/25 bg-red-500/15 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <CircleSlash className="h-4 w-4 text-red-400" />
                <h3 className="text-sm font-semibold text-red-200">Missing</h3>
              </div>
              <span className="rounded-full border border-red-500/40 bg-[#0B1220] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-red-300">
                {missingFields.length}
              </span>
            </div>
            <div className="flex-1 space-y-2.5 p-4">
              {missingFields.length === 0 ? (
                <p className="py-4 text-center text-xs text-[#94A3B8]">
                  Every brief field has been mentioned.
                </p>
              ) : (
                missingFields.map((fieldKey) => (
                  <div
                    key={fieldKey}
                    className="flex items-center justify-between gap-3 rounded-xl border border-red-500/25 bg-red-500/5 px-3.5 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#F8FAFC]">
                        {formatFieldLabel(fieldKey)}
                      </p>
                      <p className="mt-0.5 text-xs text-red-300/90">
                        Not mentioned in request
                      </p>
                    </div>
                    <Badge variant="danger" className="gap-1">
                      <CircleSlash className="h-3 w-3" />
                      Missing
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </section>

      {/* 10-field status grid */}
      <Card className="p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
            <LayoutGrid className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#F8FAFC]">
              10-field brief coverage
            </h2>
            <p className="text-xs text-[#94A3B8]">
              Status of every required brief section derived from quote-verified analysis.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {BRIEF_FIELDS.map((key) => {
            const status = fields[key] || 'missing';
            const st = fieldStatusStyles(status);
            return (
              <div
                key={key}
                className={cn(
                  'rounded-xl border px-3.5 py-3 transition-colors',
                  st.card
                )}
              >
                <div className="flex items-center gap-1.5">
                  <StatusIcon status={status} />
                  <span
                    className={cn(
                      'text-[11px] font-semibold uppercase tracking-wider',
                      st.text
                    )}
                  >
                    {st.label}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#F8FAFC]">
                  {formatFieldLabel(key)}
                </p>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Vague terms & Contradictions */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-500/35 bg-teal-500/15 text-teal-300">
                <ScanSearch className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-semibold text-[#F8FAFC]">
                Vague terms detected
              </h2>
            </div>
            <Badge variant={vagueTerms.length > 0 ? 'warning' : 'secondary'}>
              {vagueTerms.length}
            </Badge>
          </div>

          {vagueTerms.length === 0 ? (
            <p className="mt-4 rounded-xl border border-slate-800 bg-[#0B1220] px-4 py-5 text-center text-sm text-[#94A3B8]">
              No vague wording detected in the request.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-slate-800 rounded-xl border border-slate-800 bg-[#0B1220]">
              {vagueTerms.map((v, i) => (
                <div
                  key={i}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
                >
                  <span className="inline-flex items-center rounded-md border border-amber-500/35 bg-amber-500/15 px-2 py-0.5 font-medium text-amber-200">
                    &ldquo;{v.term}&rdquo;
                  </span>
                  <span className="text-xs text-[#94A3B8]">{v.why}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-semibold text-[#F8FAFC]">
                Contradictions
              </h2>
            </div>
            <Badge variant={contradictions.length > 0 ? 'danger' : 'secondary'}>
              {contradictions.length}
            </Badge>
          </div>

          {contradictions.length === 0 ? (
            <p className="mt-4 rounded-xl border border-slate-800 bg-[#0B1220] px-4 py-5 text-center text-sm text-[#94A3B8]">
              No contradicting statements found.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {contradictions.map((c, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 space-y-2.5"
                >
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <blockquote className="rounded-lg border border-red-500/25 bg-[#0B1220] px-3 py-2 text-xs italic text-slate-200">
                      &ldquo;{c.quote_a}&rdquo;
                    </blockquote>
                    <blockquote className="rounded-lg border border-red-500/25 bg-[#0B1220] px-3 py-2 text-xs italic text-slate-200">
                      &ldquo;{c.quote_b}&rdquo;
                    </blockquote>
                  </div>
                  {c.note && (
                    <p className="text-xs font-medium text-red-200">{c.note}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
