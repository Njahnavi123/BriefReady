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
    <p className="whitespace-pre-wrap text-[14.5px] leading-[1.8] text-slate-800">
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
    return <CheckCircle2 className={cn('h-3.5 w-3.5 text-emerald-700', className)} />;
  }
  if (status === 'unclear') {
    return <HelpCircle className={cn('h-3.5 w-3.5 text-amber-700', className)} />;
  }
  return <CircleSlash className={cn('h-3.5 w-3.5 text-red-700', className)} />;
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
      {/* 5 Summary cards: Confirmed, Unclear, Missing, Risk, Confidence */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Card className="border-t-[3px] border-t-emerald-500 p-4 transition-shadow hover:shadow-card-hover">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
              Confirmed
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/80">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-slate-900">
            {confirmedItems.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Verified quotes</p>
        </Card>

        <Card className="border-t-[3px] border-t-amber-500 p-4 transition-shadow hover:shadow-card-hover">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-800">
              Unclear
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-700 border border-amber-200/80">
              <HelpCircle className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-slate-900">
            {unclearItems.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Needs specifics</p>
        </Card>

        <Card className="border-t-[3px] border-t-red-500 p-4 transition-shadow hover:shadow-card-hover">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-red-800">
              Missing
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-700 border border-red-200/80">
              <CircleSlash className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-slate-900">
            {missingFields.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Of 10 fields</p>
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
            <p className="text-2xl font-semibold tracking-tight text-slate-900">
              {risk.level}
            </p>
            <span className="text-xs font-medium tabular-nums text-slate-500">
              {risk.score} pts
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {riskReasons.length} {riskReasons.length === 1 ? 'reason' : 'reasons'}
          </p>
        </Card>

        <Card className="col-span-2 sm:col-span-1 border-t-[3px] border-t-[#2563EB] p-4 transition-shadow hover:shadow-card-hover">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Confidence
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-200/80 bg-blue-50 text-[#2563EB]">
              <Gauge className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-slate-900">
            {confidence}%
          </p>
          <p className="mt-1 text-xs text-slate-500">Rule-based score</p>
        </Card>
      </div>

      {/* Confidence Ring + Risk reasons detail */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="flex flex-col items-center justify-center p-6 sm:flex-row sm:justify-start sm:gap-6 lg:col-span-4">
          <ConfidenceRing value={confidence} size={104} strokeWidth={9} />
          <div className="mt-4 text-center sm:mt-0 sm:text-left">
            <h2 className="text-sm font-semibold text-slate-900">
              Brief confidence
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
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
                <h2 className="text-sm font-semibold text-slate-900">
                  Risk breakdown
                </h2>
                <p className="text-xs text-slate-500">
                  Total score:{' '}
                  <span className="font-semibold tabular-nums text-slate-700">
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
            <div className="mt-4 rounded-xl border border-emerald-200/80 bg-emerald-50/50 px-4 py-3 text-sm text-emerald-900">
              No risk penalties triggered. Requirements look well defined.
            </div>
          ) : (
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {riskReasons.map((r, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 text-sm"
                >
                  <span className="text-slate-700">{r.reason}</span>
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
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-200/80 bg-blue-50 text-[#2563EB]">
              <Quote className="h-3.5 w-3.5" />
            </div>
            <h2 className="text-sm font-semibold text-slate-900">
              Original request
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Confirmed quote
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5 text-amber-600" />
              Unclear quote
            </span>
            {contradictions.length > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
                Contradiction
              </span>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5">
            <HighlightedText
              text={project.request_text}
              entries={highlightEntries}
            />
          </div>

          {replies.length > 0 && (
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                Client replies included in this analysis ({replies.length})
              </p>
              <div className="space-y-2">
                {replies.map((reply, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-teal-200/70 bg-teal-50/40 px-4 py-3"
                  >
                    <p className="mb-1 text-[11px] font-semibold text-[#0D9488]">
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

      {/* Confirmed / Unclear / Missing columns with tinted headers */}
      <section aria-label="Requirement breakdown">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Confirmed column */}
          <Card className="flex flex-col overflow-hidden border-emerald-200">
            <div className="flex items-center justify-between border-b border-emerald-200/80 bg-emerald-100/70 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                <h3 className="text-sm font-semibold text-emerald-950">
                  Confirmed
                </h3>
              </div>
              <span className="rounded-full border border-emerald-300/80 bg-white px-2.5 py-0.5 text-xs font-semibold tabular-nums text-emerald-800">
                {confirmedItems.length}
              </span>
            </div>
            <div className="flex-1 space-y-3 p-4">
              {confirmedItems.length === 0 ? (
                <p className="py-4 text-center text-xs text-slate-500">
                  No requirements confirmed yet.
                </p>
              ) : (
                confirmedItems.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-3.5"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                      {formatFieldLabel(item.field)}
                    </span>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {item.value}
                    </p>
                    {item.quote && (
                      <blockquote className="mt-2 border-l-2 border-emerald-500 pl-2.5 text-xs italic text-slate-700">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    )}
                    {item.reason && (
                      <p className="mt-2 text-xs text-slate-600">{item.reason}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Unclear column */}
          <Card className="flex flex-col overflow-hidden border-amber-200">
            <div className="flex items-center justify-between border-b border-amber-200/80 bg-amber-100/75 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-amber-700" />
                <h3 className="text-sm font-semibold text-amber-950">Unclear</h3>
              </div>
              <span className="rounded-full border border-amber-300/80 bg-white px-2.5 py-0.5 text-xs font-semibold tabular-nums text-amber-800">
                {unclearItems.length}
              </span>
            </div>
            <div className="flex-1 space-y-3 p-4">
              {unclearItems.length === 0 ? (
                <p className="py-4 text-center text-xs text-slate-500">
                  No unclear statements flagged.
                </p>
              ) : (
                unclearItems.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-amber-200/80 bg-amber-50/40 p-3.5"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                      {formatFieldLabel(item.field)}
                    </span>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {item.value}
                    </p>
                    {item.quote && (
                      <blockquote className="mt-2 border-l-2 border-amber-500 pl-2.5 text-xs italic text-slate-700">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    )}
                    {item.reason && (
                      <p className="mt-2 text-xs text-amber-900">{item.reason}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Missing column */}
          <Card className="flex flex-col overflow-hidden border-red-200">
            <div className="flex items-center justify-between border-b border-red-200/80 bg-red-100/70 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <CircleSlash className="h-4 w-4 text-red-700" />
                <h3 className="text-sm font-semibold text-red-950">Missing</h3>
              </div>
              <span className="rounded-full border border-red-300/80 bg-white px-2.5 py-0.5 text-xs font-semibold tabular-nums text-red-800">
                {missingFields.length}
              </span>
            </div>
            <div className="flex-1 space-y-2.5 p-4">
              {missingFields.length === 0 ? (
                <p className="py-4 text-center text-xs text-slate-500">
                  Every brief field has been mentioned.
                </p>
              ) : (
                missingFields.map((fieldKey) => (
                  <div
                    key={fieldKey}
                    className="flex items-center justify-between gap-3 rounded-xl border border-red-200/80 bg-red-50/40 px-3.5 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {formatFieldLabel(fieldKey)}
                      </p>
                      <p className="mt-0.5 text-xs text-red-800">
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
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-[#4F46E5]">
            <LayoutGrid className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              10-field brief coverage
            </h2>
            <p className="text-xs text-slate-500">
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
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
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
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-200/80 bg-teal-50 text-[#0D9488]">
                <ScanSearch className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-semibold text-slate-900">
                Vague terms detected
              </h2>
            </div>
            <Badge variant={vagueTerms.length > 0 ? 'warning' : 'secondary'}>
              {vagueTerms.length}
            </Badge>
          </div>

          {vagueTerms.length === 0 ? (
            <p className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-5 text-center text-sm text-slate-500">
              No vague wording detected in the request.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200/80">
              {vagueTerms.map((v, i) => (
                <div
                  key={i}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
                >
                  <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-medium text-amber-900">
                    &ldquo;{v.term}&rdquo;
                  </span>
                  <span className="text-xs text-slate-600">{v.why}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-[#4F46E5]">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-semibold text-slate-900">
                Contradictions
              </h2>
            </div>
            <Badge variant={contradictions.length > 0 ? 'danger' : 'secondary'}>
              {contradictions.length}
            </Badge>
          </div>

          {contradictions.length === 0 ? (
            <p className="mt-4 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-5 text-center text-sm text-slate-500">
              No contradicting statements found.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {contradictions.map((c, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-red-200/80 bg-red-50/40 p-4 space-y-2.5"
                >
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <blockquote className="rounded-lg border border-red-200/60 bg-white px-3 py-2 text-xs italic text-slate-700">
                      &ldquo;{c.quote_a}&rdquo;
                    </blockquote>
                    <blockquote className="rounded-lg border border-red-200/60 bg-white px-3 py-2 text-xs italic text-slate-700">
                      &ldquo;{c.quote_b}&rdquo;
                    </blockquote>
                  </div>
                  {c.note && (
                    <p className="text-xs font-medium text-red-900">{c.note}</p>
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
