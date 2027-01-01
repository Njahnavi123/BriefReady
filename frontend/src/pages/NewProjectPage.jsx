import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { api } from '@/lib/api';
import { Button, Card, Input, Label, Textarea } from '@/components/ui/primitives';
import { LiveAnalysis } from '@/components/LiveAnalysis';
import { ErrorBanner } from '@/components/StatusViews';
import { cn, DEMO_REQUEST } from '@/lib/utils';

const NAME_MAX = 120;
const CLIENT_MAX = 120;
const REQ_MIN = 10;
const REQ_MAX = 6000;

export default function NewProjectPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [client, setClient] = useState('');
  const [deadline, setDeadline] = useState('');
  const [requestText, setRequestText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (location.state?.request_text) {
      setRequestText(location.state.request_text);
    }
    if (location.state?.demo && !name) {
      setName('Ecommerce Website');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  const trimmedName = name.trim();
  const trimmedReq = requestText.trim();
  const reqLen = requestText.length;

  const nameError =
    touched && !trimmedName
      ? 'Project name is required.'
      : name.length > NAME_MAX
      ? `Maximum ${NAME_MAX} characters.`
      : '';
  const clientError =
    client.length > CLIENT_MAX ? `Maximum ${CLIENT_MAX} characters.` : '';
  const reqError =
    touched && trimmedReq.length < REQ_MIN
      ? `Enter at least ${REQ_MIN} characters so BriefReady can analyze the request.`
      : reqLen > REQ_MAX
      ? `Maximum ${REQ_MAX} characters.`
      : '';

  const isValid =
    trimmedName.length >= 1 &&
    name.length <= NAME_MAX &&
    client.length <= CLIENT_MAX &&
    trimmedReq.length >= REQ_MIN &&
    reqLen <= REQ_MAX;

  const runSubmit = async (e) => {
    if (e) e.preventDefault();
    setTouched(true);
    setError('');

    if (!isValid) return;

    setDone(false);
    setSubmitting(true);
    try {
      const created = await api.create({
        name: trimmedName,
        client: client.trim(),
        deadline: deadline || null,
        request_text: trimmedReq,
      });
      setDone(true);
      await new Promise((resolve) => setTimeout(resolve, 700));
      toast.success('Analysis complete');
      navigate(`/projects/${created.id}`);
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9DBBC0] transition-colors hover:text-[#F8FAFC]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      <div className="mt-4">
        <h1 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">
          New project
        </h1>
        <p className="mt-1 text-sm text-[#9DBBC0]">
          Paste the client&apos;s raw message. BriefReady will separate confirmed facts from unclear and missing requirements.
        </p>
      </div>

      {submitting && (
        <div className="mt-6">
          <LiveAnalysis done={done} />
        </div>
      )}

      {error && !submitting && (
        <div className="mt-6">
          <ErrorBanner message={error} onRetry={() => runSubmit()} />
        </div>
      )}

      <Card className="mt-6 p-5 sm:p-7">
        <form onSubmit={runSubmit} className="space-y-5" noValidate>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="project-name">
                Project name <span className="text-red-400">*</span>
              </Label>
              <span className="text-xs tabular-nums text-[#9DBBC0]">
                {name.length}/{NAME_MAX}
              </span>
            </div>
            <Input
              id="project-name"
              placeholder="e.g. Modern Ecommerce Website"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={NAME_MAX}
              disabled={submitting}
              required
            />
            {nameError && <p className="text-xs text-red-400">{nameError}</p>}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="client-name">Client</Label>
                <span className="text-xs tabular-nums text-[#9DBBC0]">
                  {client.length}/{CLIENT_MAX}
                </span>
              </div>
              <Input
                id="client-name"
                placeholder="Optional"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                maxLength={CLIENT_MAX}
                disabled={submitting}
              />
              {clientError && <p className="text-xs text-red-400">{clientError}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline</Label>
              <Input
                id="deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                disabled={submitting}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor="request-text">
                Client request <span className="text-red-400">*</span>
              </Label>
              <button
                type="button"
                disabled={submitting}
                onClick={() => {
                  setRequestText(DEMO_REQUEST);
                  if (!name.trim()) setName('Ecommerce Website');
                }}
                className="text-xs font-medium text-indigo-300 hover:text-indigo-200 hover:underline disabled:opacity-50"
              >
                Fill demo request
              </button>
            </div>
            <Textarea
              id="request-text"
              rows={8}
              placeholder="Paste the client's email, chat message, or brief notes (10 to 6,000 characters)..."
              value={requestText}
              onChange={(e) => setRequestText(e.target.value)}
              maxLength={REQ_MAX}
              disabled={submitting}
              className="min-h-[180px] leading-relaxed"
              required
            />
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className={cn(reqError ? 'text-red-400' : 'text-[#9DBBC0]')}>
                {reqError || 'Minimum 10 characters'}
              </span>
              <span
                className={cn(
                  'tabular-nums font-medium',
                  reqLen > REQ_MAX
                    ? 'text-red-400'
                    : trimmedReq.length >= REQ_MIN
                    ? 'text-slate-300'
                    : 'text-slate-500'
                )}
              >
                {reqLen.toLocaleString()} / {REQ_MAX.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#9DBBC0]">
              First analysis can take over a minute while the backend initializes.
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="w-full sm:w-auto"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Analyze
                </>
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
