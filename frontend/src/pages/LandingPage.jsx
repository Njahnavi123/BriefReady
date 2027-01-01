import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  CircleSlash,
  ClipboardCheck,
  FileEdit,
  FileSearch,
  Gauge,
  HelpCircle,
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
    iconWrap: 'bg-blue-50 text-[#2563EB] border-blue-200/80',
    accentBar: 'from-[#2563EB] to-blue-400',
  },
  {
    icon: ScanSearch,
    title: 'Vague word detection',
    description:
      'Automatically spots subjective or unmeasurable words like "modern", "fast", or "ASAP" and explains why each needs clarification.',
    iconWrap: 'bg-indigo-50 text-[#4F46E5] border-indigo-200/80',
    accentBar: 'from-[#4F46E5] to-indigo-400',
  },
  {
    icon: FileSearch,
    title: 'Missing detail check',
    description:
      'Checks all 10 brief sections so omitted areas like budget, deployment, maintenance, or acceptance criteria stand out immediately.',
    iconWrap: 'bg-teal-50 text-[#0D9488] border-teal-200/80',
    accentBar: 'from-[#0D9488] to-teal-400',
  },
  {
    icon: Gauge,
    title: 'Rule-based risk and confidence',
    description:
      'Deterministic scoring calculates a confidence percentage and Low, Medium, or High risk level with every reason and point penalty listed.',
    iconWrap: 'bg-sky-50 text-sky-700 border-sky-200/80',
    accentBar: 'from-sky-600 to-sky-400',
  },
  {
    icon: FileEdit,
    title: 'Editable brief',
    description:
      'Edit all 10 structured brief fields directly, track unsaved changes, tick off confirmed deliverables, and copy the brief as plain text.',
    iconWrap: 'bg-indigo-50 text-[#4F46E5] border-indigo-200/80',
    accentBar: 'from-[#4F46E5] to-[#2563EB]',
  },
  {
    icon: MessageSquareQuote,
    title: 'Client questions',
    description:
      'Get priority-ordered questions ready to copy, then paste client replies to re-analyze while keeping your manual brief edits intact.',
    iconWrap: 'bg-teal-50 text-[#0D9488] border-teal-200/80',
    accentBar: 'from-[#0D9488] to-cyan-500',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Paste the client request',
    description:
      'Enter a project name, optional client and deadline, and the raw email or message your client sent.',
    badgeClass: 'bg-[#2563EB] text-white shadow-primary',
    borderAccent: 'border-t-[#2563EB]',
  },
  {
    number: '02',
    title: 'Separate facts from unknowns',
    description:
      'Review quote-verified items sorted into Confirmed, Unclear, and Missing, plus risk reasons and vague wording.',
    badgeClass: 'bg-[#4F46E5] text-white shadow-sm',
    borderAccent: 'border-t-[#4F46E5]',
  },
  {
    number: '03',
    title: 'Clarify and edit your brief',
    description:
      'Send prioritized questions, add client replies to re-score the brief, and refine every field before kickoff.',
    badgeClass: 'bg-[#0D9488] text-white shadow-sm',
    borderAccent: 'border-t-[#0D9488]',
  },
];

export default function LandingPage() {
  return (
    <div>
      {/* Hero with soft blue-to-teal wash */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-hero-wash">
        <div className="bg-subtle-grid">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Hero copy & CTAs */}
              <div className="lg:col-span-6">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-3 py-1 text-xs font-medium text-slate-700 shadow-card">
                  <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
                  Requirement analysis &amp; brief builder
                </div>

                <h1 className="text-4xl font-semibold tracking-[-0.03em] text-slate-900 sm:text-5xl sm:leading-[1.08]">
                  Clarify requirements{' '}
                  <span className="bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#0D9488] bg-clip-text text-transparent">
                    before you build
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
                  Turn a vague client request into an editable project brief while
                  keeping what the client actually said strictly separate from what
                  is unclear or missing.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
                      className="w-full sm:w-auto border-indigo-200/90 bg-white/95 text-slate-900 hover:bg-indigo-50/60"
                    >
                      <Sparkles className="h-4 w-4 text-[#4F46E5]" />
                      Try demo
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right: Static Example transformation card */}
              <div className="lg:col-span-6">
                <Card className="overflow-hidden border-slate-200/90 bg-white/95 shadow-card-hover">
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <ClipboardCheck className="h-4 w-4 text-[#4F46E5]" />
                      <span className="text-xs font-semibold text-slate-800">
                        How a request breaks down
                      </span>
                    </div>
                    <Badge variant="indigo" className="text-[11px] font-semibold">
                      Example
                    </Badge>
                  </div>

                  <div className="p-4 sm:p-5 space-y-4">
                    {/* Raw message */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Client message
                      </p>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900">
                        &ldquo;Build a{' '}
                        <mark className="hl-unclear">modern</mark>{' '}
                        <mark className="hl-confirmed">ecommerce website</mark>{' '}
                        <mark className="hl-unclear">ASAP</mark>.&rdquo;
                      </p>
                    </div>

                    {/* Visual connector */}
                    <div className="flex items-center justify-center">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200/80 bg-teal-50 px-3 py-1 text-[11px] font-semibold text-[#0D9488]">
                        <ArrowDown className="h-3.5 w-3.5" />
                        Structured brief
                      </div>
                    </div>

                    {/* Output brief preview rows */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200/90 bg-emerald-50/60 px-3.5 py-2.5">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                            Deliverables
                          </p>
                          <p className="text-sm font-medium text-slate-900">
                            Ecommerce website
                          </p>
                        </div>
                        <Badge variant="success" className="gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Confirmed
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200/90 bg-amber-50/60 px-3.5 py-2.5">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                            Design &amp; Timeline
                          </p>
                          <p className="text-sm font-medium text-slate-900">
                            &ldquo;modern&rdquo;, &ldquo;ASAP&rdquo; — needs specifics
                          </p>
                        </div>
                        <Badge variant="warning" className="gap-1">
                          <HelpCircle className="h-3.5 w-3.5" />
                          Unclear
                        </Badge>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200/90 bg-red-50/60 px-3.5 py-2.5">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-red-800">
                            Budget &amp; Deployment
                          </p>
                          <p className="text-sm font-medium text-slate-900">
                            To Be Confirmed
                          </p>
                        </div>
                        <Badge variant="danger" className="gap-1">
                          <CircleSlash className="h-3.5 w-3.5" />
                          Missing
                        </Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Card Features Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4F46E5]">
            Built for clarity
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Everything you need to scope a request honestly
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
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
                className="group relative overflow-hidden p-6 transition-all duration-200 hover:border-slate-300 hover:shadow-card-hover"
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
                <h3 className="mt-4 text-[15px] font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How it works with colour-numbered steps */}
      <section className="border-y border-slate-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D9488]">
              How it works
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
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
                <h3 className="mt-4 text-[15px] font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Closing New Project banner */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#0D9488] px-6 py-12 text-center shadow-card-hover sm:px-12 sm:py-14">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Ready to clarify your next client request?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-blue-50 sm:text-base">
              Paste a message, inspect quote-backed requirements, and build an
              editable project brief in minutes.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/new" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-white text-[#1D4ED8] hover:bg-blue-50 shadow-sm"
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
                  className="w-full sm:w-auto border border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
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
