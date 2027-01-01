import React, { useEffect, useRef, useState } from 'react';
import { useMatch } from 'react-router-dom';
import { toast } from 'sonner';
import {
  AlertCircle,
  Bot,
  Check,
  Copy,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { RobotBuddy } from '@/components/RobotBuddy';
import { api } from '@/lib/api';
import { Badge, Button, Textarea } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

const STARTER_CHIPS = [
  'Draft client questions',
  'How do I update requirements?',
  'Summarize my projects',
];

function DraftBox({ draft }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      toast.success('Draft copied');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Unable to copy draft.');
    }
  };

  return (
    <div className="mt-2.5 overflow-hidden rounded-xl border border-indigo-500/35 bg-[#06181D]">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-indigo-500/10 px-3 py-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
          Draft
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-slate-200 transition-colors hover:bg-slate-800"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3 text-slate-400" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words px-3 py-2.5 font-sans text-xs leading-relaxed text-slate-200">
        {draft}
      </pre>
    </div>
  );
}

export function MentorDrawer() {
  const projectMatch = useMatch('/projects/:id');
  const currentProjectId = projectMatch?.params?.id || null;

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const scrollEndRef = useRef(null);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, sending]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendMessage = async (textToSend) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || sending) return;

    const history = messages
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    const userMsg = { role: 'user', content: clean };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setSending(true);
    setError('');

    try {
      const res = await api.mentor(clean, currentProjectId, history);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: res?.reply || 'No response received.',
          draft: res?.draft || null,
        },
      ]);
    } catch (err) {
      setError(err.message || 'Mentor could not respond. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div className="no-print">
      {/* Floating launcher button */}
      {!open && (
        <>
          <RobotBuddy onClick={() => setOpen(true)} />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-[#0F7F8A] px-4 py-3 text-sm font-semibold text-white shadow-primary transition-all hover:bg-[#0B6770] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7F8A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06181D]"
          aria-label="Open BriefReady Mentor"
        >
          <Sparkles className="h-4 w-4" />
          <span>BriefReady Mentor</span>
        </button>
        </>
      )}

      {/* Slide-over drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="BriefReady Mentor">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-[#0A2228] shadow-modal">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-4 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-500/40 bg-indigo-500/15 text-indigo-300">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-semibold text-[#F8FAFC]">
                    BriefReady Mentor
                  </h2>
                  <p className="text-[11px] text-[#9DBBC0]">
                    {currentProjectId
                      ? 'Connected to current project'
                      : 'Workspace assistant'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([]);
                      setError('');
                    }}
                    disabled={sending}
                    className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 disabled:opacity-50"
                    title="Clear chat"
                    aria-label="Clear chat"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
                  aria-label="Close Mentor drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Context bar */}
            {currentProjectId && (
              <div className="border-b border-slate-800/80 bg-indigo-500/5 px-4 py-2">
                <Badge variant="indigo" className="text-[11px]">
                  Using current project context
                </Badge>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.length === 0 ? (
                <div className="space-y-4 py-6">
                  <div className="text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-[#F8FAFC]">
                      Ask BriefReady Mentor
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#9DBBC0]">
                      Get help drafting client questions, updating requirements, or summarizing your projects.
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-2">
                    {STARTER_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        disabled={sending}
                        onClick={() => sendMessage(chip)}
                        className="rounded-xl border border-slate-800 bg-[#0C252C] px-3.5 py-2.5 text-left text-xs font-medium text-slate-200 transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-white disabled:opacity-50"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      'flex',
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    <div
                      className={cn(
                        'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                        msg.role === 'user'
                          ? 'bg-[#0F7F8A] text-white'
                          : 'border border-slate-800 bg-[#0C252C] text-slate-200'
                      )}
                    >
                      <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                      {msg.draft && <DraftBox draft={msg.draft} />}
                    </div>
                  </div>
                ))
              )}

              {sending && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-[#0C252C] px-3.5 py-2.5 text-xs text-[#9DBBC0]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
                    Thinking…
                  </div>
                </div>
              )}

              {error && (
                <div
                  className="flex items-start gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-2.5 text-xs text-red-200"
                  role="alert"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400" />
                  <span className="flex-1">{error}</span>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Quick chips when conversation is active */}
            {messages.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-800/80 px-4 py-2">
                {STARTER_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={sending}
                    onClick={() => sendMessage(chip)}
                    className="shrink-0 rounded-full border border-slate-700/90 bg-[#0C252C] px-2.5 py-1 text-[11px] font-medium text-[#9DBBC0] transition-colors hover:border-indigo-500/50 hover:text-[#F8FAFC] disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-slate-800 bg-[#082026] p-3"
            >
              <div className="flex items-end gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  rows={2}
                  disabled={sending}
                  placeholder="Ask anything about your briefs…"
                  className="min-h-[44px] max-h-28 resize-none bg-[#0C252C] text-sm"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={sending || !input.trim()}
                  className="h-11 w-11 shrink-0"
                  aria-label="Send message"
                >
                  {sending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </form>
          </aside>
        </div>
      )}
    </div>
  );
}
