import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  Cpu,
  History,
  ArrowRight,
  FileEdit,
  FileSearch,
  Gauge,
  MessageSquareQuote,
  Plus,
  Quote,
  ScanSearch,
  Sparkles,
} from 'lucide-react';
import { Badge, Button, Card } from '@/components/ui/primitives';
import { DEMO_REQUEST } from '@/lib/utils';

const FEATURES = [
  {
    icon: Quote,
    title: 'Source-backed extraction',
    description:
      'Every extracted item must link to an exact quote from the client message so unverified claims never slip into your brief.',
    iconWrap: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/35',
    accentBar: 'from-[#0F7F8A] to-indigo-400',
  },
  {
    icon: ScanSearch,
    title: 'Vague word detection',
    description:
      'Automatically spots subjective or unmeasurable words like "modern", "fast", or "ASAP" and explains why each needs clarification.',
    iconWrap: 'bg-teal-500/15 text-teal-300 border-teal-500/35',
    accentBar: 'from-[#14B8A6] to-teal-300',
  },
  {
    icon: FileSearch,
    title: 'Missing detail check',
    description:
      'Checks all 10 brief sections so omitted areas like budget, deployment, maintenance, or acceptance criteria stand out immediately.',
    iconWrap: 'bg-blue-500/15 text-blue-300 border-blue-500/35',
    accentBar: 'from-blue-500 to-indigo-400',
  },
  {
    icon: Gauge,
    title: 'Rule-based risk and confidence',
    description:
      'Deterministic scoring calculates a confidence percentage and Low, Medium, or High risk level with every reason and point penalty listed.',
    iconWrap: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
    accentBar: 'from-sky-500 to-teal-400',
  },
  {
    icon: FileEdit,
    title: 'Editable brief',
    description:
      'Edit all 10 structured brief fields directly, track unsaved changes, tick off confirmed deliverables, copy plain text, or export a clean PDF.',
    iconWrap: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/35',
    accentBar: 'from-[#0F7F8A] to-sky-400',
  },
  {
    icon: MessageSquareQuote,
    title: 'Client questions',
    description:
      'Get priority-ordered questions ready to copy, then paste client replies to re-analyze while keeping your manual brief edits intact.',
    iconWrap: 'bg-teal-500/15 text-teal-300 border-teal-500/35',
    accentBar: 'from-teal-500 to-indigo-400',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Paste the client request',
    description:
      'Enter a project name, optional client and deadline, and the raw email or message your client sent.',
    badgeClass: 'bg-[#0F7F8A] text-white shadow-primary',
    borderAccent: 'border-t-[#0F7F8A]',
  },
  {
    number: '02',
    title: 'Separate facts from unknowns',
    description:
      'Review quote-verified items sorted into Confirmed, Unclear, and Missing, plus risk reasons and vague wording.',
    badgeClass: 'bg-sky-500 text-white shadow-sm',
    borderAccent: 'border-t-sky-500',
  },
  {
    number: '03',
    title: 'Clarify and edit your brief',
    description:
      'Send prioritized questions, add client replies to re-score the brief, track versions, and build your technical plan.',
    badgeClass: 'bg-teal-500 text-slate-950 shadow-sm',
    borderAccent: 'border-t-teal-500',
  },
];

const HIGHLIGHTS = [
  { icon: Cpu, title: 'AI Architecture Planner', where: 'Project → Planner tab',
    text: 'Suggested tech stack, modules with priorities, phased timeline and technical risks.',
    tone: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300' },
  { icon: History, title: 'Version History', where: 'Project → Version history tab',
    text: 'See what changed after each edit or client reply, and restore an older brief.',
    tone: 'border-teal-500/40 bg-teal-500/10 text-teal-300' },
  { icon: Bot, title: 'BriefReady Mentor', where: 'Button at bottom right',
    text: 'Ask about your projects and get client questions drafted, ready to copy.',
    tone: 'border-sky-500/40 bg-sky-500/10 text-sky-300' },
];

export default function LandingPage() {
  return (
    <div>
      {/* Hero with subtle midnight indigo glow */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-hero-glow">
        <div className="bg-subtle-grid">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <div className="flex justify-center text-center">
              <div className="flex max-w-3xl flex-col items-center">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-[#0C252C]/90 px-3 py-1 text-xs font-medium text-slate-200">
                  <span className="h-2 w-2 rounded-full bg-teal-400" />
                  Requirement analysis &amp; brief builder
                </div>

                <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#F8FAFC] sm:text-5xl sm:leading-[1.08]">
                  Clarify requirements{' '}
                  <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-teal-300 bg-clip-text text-transparent">
                    before you build
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9DBBC0] sm:text-[17px]">
                  Turn a vague client request into an editable project brief while
                  keeping what the client actually said strictly separate from what
                  is unclear or missing.
                </p>

                <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row sm:items-center">
                  <Link to="/new" className="w-full sm:w-auto">
                    <Button size="lg" className="w-full sm:w-auto">
                      <Plus className="h-4 w-4" />
                      New project
                    </Button>
                  </Link>
                  <Link
                    to="/new"
                    state={{ demo: true, request_text: DEMO_REQUEST }}
                    className="w-full sm:w-auto"
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      <Sparkles className="h-4 w-4 text-indigo-400" />
                      Try demo
                      <ArrowRight className="h-4 w-4 text-slate-500" />
                    </Button>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Highlighted project features */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <h2 className="text-center text-2xl font-semibold text-[#F8FAFC]">
          More inside every project
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, text, where, tone }) => (
            <Link key={title} to="/projects" className="block">
              <Card className="h-full p-6 transition-shadow hover:shadow-card-hover">
                <div className={`inline-flex rounded-xl border p-3 ${tone}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9DBBC0]">{text}</p>
                <p className={`mt-4 inline-block rounded-full border px-3 py-1 text-xs font-medium ${tone}`}>
                  {where}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* 6-Card Features Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            Built for clarity
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
            Everything you need to scope a request honestly
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#9DBBC0] sm:text-base">
            Every view separates exact client quotes from assumptions, vague wording,
            and open gaps.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="relative overflow-hidden p-6 transition-all duration-200 hover:border-slate-700 hover:shadow-card-hover"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${feature.accentBar}`}
                  aria-hidden="true"
                />
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${feature.iconWrap}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-[#F8FAFC]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9DBBC0]">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-slate-800/80 bg-[#0C1220]/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-400">
              How it works
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
              From rough message to clear brief
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STEPS.map((step) => (
              <Card
                key={step.number}
                className={`border-t-4 p-6 transition-shadow hover:shadow-card-hover ${step.borderAccent}`}
              >
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${step.badgeClass}`}
                >
                  {step.number}
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9DBBC0]">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA banner */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="overflow-hidden rounded-2xl border border-indigo-500/35 bg-gradient-to-r from-[#312E81] via-[#3730A3] to-[#115E59] px-6 py-12 text-center shadow-card-hover sm:px-12 sm:py-14">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Ready to clarify your next client request?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-indigo-100/90 sm:text-base">
              Paste a message, inspect quote-backed requirements, and build an
              editable project brief in minutes.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/new" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-white text-[#312E81] hover:bg-indigo-50 shadow-sm"
                >
                  <Plus className="h-4 w-4" />
                  New project
                </Button>
              </Link>
              <Link
                to="/new"
                state={{ demo: true, request_text: DEMO_REQUEST }}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  variant="ghost"
                  className="w-full sm:w-auto border border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                >
                  <Sparkles className="h-4 w-4" />
                  Try demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
