import React, { useState } from 'react';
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

const TABS = [
  { label: 'Raw → Structured Brief', icon: FileEdit },
  { label: 'AI Architecture Planner', icon: Cpu },
  { label: 'Mentor & Version Diff', icon: History },
];

const SAMPLES = {
  before: {
    score: 25,
    message: 'Build a modern online store ASAP with easy payments.',
    rows: [['Deliverable', 'Online store', 'Confirmed'], ['Design', '“modern”', 'Unclear'],
      ['Timeline', '“ASAP”', 'Unclear'], ['Features', '“easy payments”', 'Unclear'], ['Budget', 'To Be Confirmed', 'Missing']],
  },
  after: {
    score: 85,
    message: 'After the client answers the follow-up questions',
    rows: [['Deliverable', 'Online store', 'Confirmed'], ['Design', 'Matches the reference site shared', 'Confirmed'],
      ['Timeline', 'Launch on 15 March', 'Confirmed'], ['Features', 'Catalogue, cart, UPI and cards', 'Confirmed'], ['Budget', '₹60,000', 'Confirmed']],
  },
};

const TONES = { Confirmed: 'success', Unclear: 'warning', Missing: 'danger' };

function ProductPreview() {
  const [tab, setTab] = useState(0);
  const [stage, setStage] = useState('before');
  const sample = SAMPLES[stage];
  const box = 'rounded-xl border border-slate-800 bg-[#071921] p-4';

  return (
    <div className="mt-12 w-full overflow-hidden rounded-2xl border border-[#22D3EE]/30 bg-[#0C252C] text-left transition-shadow hover:shadow-[0_0_40px_-12px_#22D3EE]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-5 py-3">
        <h2 className="text-lg font-semibold">See BriefReady in Action</h2>
        <span className="text-xs text-[#9DBBC0]">Illustrative example</span>
      </div>
      <div role="tablist" className="flex flex-wrap gap-2 px-5 pt-4">
        {TABS.map(({ label, icon: Icon }, i) => (
          <button key={label} type="button" role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${tab === i ? 'bg-[#22D3EE] text-[#071921]' : 'text-[#9DBBC0] hover:text-[#22D3EE]'}`}>
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="p-5">
        {tab === 0 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                {[['before', 'First message'], ['after', 'After clarification']].map(([key, label]) => (
                  <button key={key} type="button" aria-pressed={stage === key} onClick={() => setStage(key)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${stage === key ? 'border-[#22D3EE] text-[#22D3EE]' : 'border-slate-700 text-[#9DBBC0]'}`}>
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-sm text-[#9DBBC0]">
                Confidence <span className="text-3xl font-bold text-[#22D3EE]">{sample.score}%</span>
              </p>
            </div>
            <p className={`${box} mt-3 text-sm`}>{sample.message}</p>
            <ul className="mt-3 divide-y divide-slate-800">
              {sample.rows.map(([field, value, status]) => (
                <li key={field} className="grid grid-cols-[6rem_1fr_auto] items-center gap-3 py-2 text-sm">
                  <span className="text-[#9DBBC0]">{field}</span>
                  <span>{value}</span>
                  <Badge variant={TONES[status]}>{status}</Badge>
                </li>
              ))}
            </ul>
          </>
        )}
        {tab === 1 && (
          <div className="grid gap-3 sm:grid-cols-3">
            {[['Suggested stack', 'React, FastAPI, PostgreSQL'], ['Core modules', 'Catalogue (High), Checkout (High), Admin (Medium)'], ['Phases', 'Design, Build, Test, Launch']].map(([title, text]) => (
              <div key={title} className={box}>
                <h3 className="text-sm font-semibold text-[#22D3EE]">{title}</h3>
                <p className="mt-2 text-sm text-[#9DBBC0]">{text}</p>
              </div>
            ))}
          </div>
        )}
        {tab === 2 && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className={box}>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#22D3EE]"><Bot className="h-4 w-4" />Mentor draft</h3>
              <p className="mt-2 text-sm text-[#9DBBC0]">“Could you confirm your launch date, budget and preferred payment methods?”</p>
            </div>
            <div className={box}>
              <h3 className="text-sm font-semibold text-[#22D3EE]">Version 1 → Version 2</h3>
              <p className="mt-2 text-sm text-emerald-300">+ Added: budget</p>
              <p className="text-sm text-amber-300">~ Changed: timeline</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const FX = `
.br-stage{perspective:900px}
.br-prism{position:relative;width:0;height:0;transform-style:preserve-3d;animation:br-spin 16s linear infinite}
.br-face{position:absolute;left:-70px;top:-105px;width:140px;height:210px;border:1.5px solid;transform-style:preserve-3d}
.br-float{animation:br-float 5s ease-in-out infinite}
.br-beam{stroke-dasharray:8 8;animation:br-dash 1s linear infinite;filter:drop-shadow(0 0 4px #22D3EE)}
@keyframes br-spin{from{transform:rotateX(-14deg) rotateY(0)}to{transform:rotateX(-14deg) rotateY(360deg)}}
@keyframes br-float{50%{transform:translateY(-10px)}}
@keyframes br-dash{to{stroke-dashoffset:-16}}
@media (prefers-reduced-motion:reduce){.br-prism,.br-float,.br-beam{animation:none}.br-prism{transform:rotateX(-14deg) rotateY(30deg)}}
`;

function Prism() {
  return (
    <div className="br-stage relative flex h-[340px] items-center justify-center" aria-hidden="true">
      <div className="br-prism">
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const color = i % 2 ? '#14B8A6' : '#22D3EE';
          return (
            <div key={deg} className="br-face" style={{ transform: `rotateY(${deg}deg) translateZ(121px)`,
              borderColor: color, background: `${color}14`, boxShadow: `0 0 24px ${color}40 inset` }}>
              <svg viewBox="0 0 140 210" className="h-full w-full" fill="none" stroke={color} strokeOpacity="0.5">
                <path d="M0 0L140 105L0 210M140 0L0 105L140 210" />
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const PILLS = [
  ['✓ Verbatim Quote Guard', 'left-0 top-6', '0s'],
  ['⚡ Deterministic Risk Engine', 'right-0 top-1/2', '1.2s'],
  ['Unquoted claims rejected', 'bottom-4 left-6', '2.4s'],
];

const PIPELINE = [
  { icon: MessageSquareQuote, title: 'Raw Client Request', text: 'Unstructured email or chat' },
  { icon: ScanSearch, title: 'Confidence Score Calculator', text: 'Scores clarity, quote evidence, and project risk' },
  { icon: Gauge, title: 'Brief & Risk Score', text: 'Confirmed, Unclear and Missing' },
];

function Pipeline() {
  return (
    <div className="mt-8 flex flex-col items-stretch gap-2 rounded-2xl border border-[#22D3EE]/30 bg-[#0C252C] p-5 text-left md:flex-row md:items-center">
      {PIPELINE.map(({ icon: Icon, title, text }, i) => (
        <React.Fragment key={title}>
          {i > 0 && (
            <svg viewBox="0 0 80 8" className="mx-auto h-2 w-20 shrink-0 rotate-90 md:rotate-0" aria-hidden="true">
              <line x1="0" y1="4" x2="80" y2="4" stroke="#22D3EE" strokeWidth="2" className="br-beam" />
            </svg>
          )}
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-800 bg-[#071921] p-4">
            <Icon className="h-6 w-6 shrink-0 text-[#22D3EE]" />
            <div>
              <h3 className="text-sm font-semibold">{title}</h3>
              <p className="text-xs text-[#9DBBC0]">{text}</p>
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div>
      <style>{FX}</style>
      {/* Hero with subtle midnight indigo glow */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-hero-glow">
        <div className="bg-subtle-grid">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="flex flex-col items-start text-left lg:col-span-7">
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

                <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:items-center">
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

              <div className="relative overflow-hidden lg:col-span-5">
                <Prism />
                {PILLS.map(([label, position, delay]) => (
                  <span key={label} style={{ animationDelay: delay }}
                    className={`br-float absolute ${position} rounded-full border border-[#22D3EE]/40 bg-[#071921]/85 px-3 py-1.5 text-xs font-medium text-[#F8FAFC] shadow-[0_0_20px_-6px_#22D3EE]`}>
                    {label}
                  </span>
                ))}
              </div>
            </div>
            <Pipeline />
            <ProductPreview />
          </div>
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
                className="p-6 transition-shadow hover:border-[#22D3EE]/60 hover:shadow-[0_0_32px_-12px_#22D3EE]"
              >
                <span className="block font-serif text-7xl font-light italic leading-none text-[#22D3EE] tabular-nums">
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
