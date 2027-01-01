import React, { useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  Check,
  Copy,
  HelpCircle,
  History,
  Loader2,
  MessageSquarePlus,
  MessageSquareQuote,
  Send,
} from 'lucide-react';
import { api } from '@/lib/api';
import { Badge, Button, Card, Label, Textarea } from '@/components/ui/primitives';
import { AnalyzingBanner, ErrorBanner } from '@/components/StatusViews';
import { cn, formatFieldLabel } from '@/lib/utils';

const REPLY_MIN = 2;
const REPLY_MAX = 3000;
const MAX_REPLIES = 5;

function priorityMeta(priority) {
  const p = Number(priority) || 3;
  if (p <= 1) {
    return { label: 'High priority', variant: 'danger' };
  }
  if (p === 2) {
    return { label: 'Medium priority', variant: 'warning' };
  }
  return { label: 'Low priority', variant: 'secondary' };
}

export default function QuestionsTab({ project, onRefreshed }) {
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const replies = Array.isArray(project.replies) ? project.replies : [];
  const limitReached = replies.length >= MAX_REPLIES;

  const sortedQuestions = useMemo(() => {
    const raw = Array.isArray(project.analysis?.questions)
      ? project.analysis.questions
      : [];
    return [...raw].sort(
      (a, b) => (Number(a.priority) || 3) - (Number(b.priority) || 3)
    );
  }, [project.analysis?.questions]);

  const handleCopyAll = async () => {
    if (sortedQuestions.length === 0) return;
    const text = sortedQuestions
      .map((q, i) => {
        const meta = q.field ? ` (${formatFieldLabel(q.field)})` : '';
        return `${i + 1}. ${q.question}${meta}`;
      })
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Copied all questions');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to copy questions.');
    }
  };

  const trimmed = replyText.trim();
  const canSubmit =
    !limitReached &&
    !submitting &&
    trimmed.length >= REPLY_MIN &&
    replyText.length <= REPLY_MAX;

  const handleSubmitReply = async (e) => {
    if (e) e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setError('');
    try {
      await api.reply(project.id, trimmed);
      // Refresh project data from API after reply
      const refreshed = await api.get(project.id);
      setReplyText('');
      onRefreshed(refreshed);
      toast.success('Client reply analyzed and brief updated');
    } catch (err) {
      setError(err.message || 'Could not submit client reply.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Questions list */}
      <div className="space-y-5 lg:col-span-7">
        <Card className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-[#4F46E5]">
                <MessageSquareQuote className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Clarification questions
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Ordered by priority to resolve the biggest unknowns first.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={handleCopyAll}
              disabled={sortedQuestions.length === 0}
              className="h-9 px-3.5 text-sm font-medium"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-500" />
                  Copy all
                </>
              )}
            </Button>
          </div>

          <div className="p-5 sm:p-6">
            {sortedQuestions.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-10 text-center">
                <HelpCircle className="h-6 w-6 text-slate-400" />
                <p className="mt-2 text-sm font-medium text-slate-700">
                  No follow-up questions generated
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Your project requirements look clear for now.
                </p>
              </div>
            ) : (
              <ol className="space-y-3">
                {sortedQuestions.map((q, idx) => {
                  const meta = priorityMeta(q.priority);
                  return (
                    <li
                      key={idx}
                      className="rounded-xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-slate-300"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border border-blue-200/80 bg-blue-50 px-1.5 text-[11px] font-semibold tabular-nums text-[#2563EB]">
                          {idx + 1}
                        </span>
                        <Badge variant={meta.variant} className="text-[11px]">
                          {meta.label}
                        </Badge>
                        {q.field && (
                          <Badge variant="indigo" className="text-[11px]">
                            {formatFieldLabel(q.field)}
                          </Badge>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-900">
                        {q.question}
                      </p>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </Card>
      </div>

      {/* Client reply box & history */}
      <div className="space-y-5 lg:col-span-5">
        {submitting && (
          <AnalyzingBanner
            title="Re-analyzing with client reply…"
            subtitle="Updating extracted facts, confidence, risk score, and unedited brief fields."
          />
        )}

        {error && !submitting && (
          <ErrorBanner message={error} onRetry={() => handleSubmitReply()} />
        )}

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-200/80 bg-teal-50 text-[#0D9488]">
                <MessageSquarePlus className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-semibold text-slate-900">
                Client reply
              </h2>
            </div>
            <Badge variant="teal" className="tabular-nums">
              {replies.length}/{MAX_REPLIES} replies
            </Badge>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs text-slate-500">
              Paste the client&apos;s answers to re-run analysis. Manual edits you saved in the Brief tab are kept intact.
            </p>

            <form onSubmit={handleSubmitReply} className="mt-4 space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="client-reply" className="sr-only">
                  Client reply
                </Label>
                <Textarea
                  id="client-reply"
                  rows={5}
                  placeholder={
                    limitReached
                      ? 'Maximum of 5 replies reached for this project.'
                      : 'Paste what your client replied (2 to 3,000 characters)…'
                  }
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  maxLength={REPLY_MAX}
                  disabled={submitting || limitReached}
                  className="min-h-[120px] leading-relaxed"
                />
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {limitReached
                      ? 'Reply limit reached (max 5).'
                      : 'Minimum 2 characters'}
                  </span>
                  <span
                    className={cn(
                      'tabular-nums font-medium',
                      replyText.length > REPLY_MAX ? 'text-red-600' : 'text-slate-400'
                    )}
                  >
                    {replyText.length.toLocaleString()} / {REPLY_MAX.toLocaleString()}
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={!canSubmit}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting &amp; re-analyzing…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit reply &amp; re-analyze
                  </>
                )}
              </Button>
            </form>
          </div>
        </Card>

        {/* Earlier replies */}
        <Card className="overflow-hidden">
          <div className="flex items-center gap-2.5 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 sm:px-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200/80 bg-blue-50 text-[#2563EB]">
              <History className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900">
              Earlier replies
            </h3>
          </div>

          <div className="p-5 sm:p-6">
            {replies.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-5 text-center text-xs text-slate-500">
                No client replies added yet.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {replies.map((reply, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-teal-200/70 bg-teal-50/35 p-3.5"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488]">
                      Reply #{idx + 1}
                    </p>
                    <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
                      {reply}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
