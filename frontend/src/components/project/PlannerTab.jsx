import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  AlertTriangle,
  Boxes,
  CalendarRange,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Info,
  Loader2,
  RefreshCw,
  Server,
  Sparkles,
} from 'lucide-react';
import { api } from '@/lib/api';
import { Badge, Button, Card } from '@/components/ui/primitives';
import { AnalyzingBanner, ErrorBanner } from '@/components/StatusViews';
import { cn } from '@/lib/utils';

const STACK_META = [
  { key: 'frontend', label: 'Frontend', icon: Globe },
  { key: 'backend', label: 'Backend', icon: Server },
  { key: 'database', label: 'Database', icon: Database },
  { key: 'deployment', label: 'Deployment', icon: Cpu },
];

function priorityBadge(priority) {
  const norm = String(priority || '').toLowerCase();
  if (norm === 'high' || norm === 'p1' || norm === 'critical' || norm === '1') {
    return 'danger';
  }
  if (norm === 'medium' || norm === 'p2' || norm === '2') {
    return 'warning';
  }
  return 'indigo';
}

export default function PlannerTab({ projectId }) {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  const loadPlan = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getPlan(projectId);
      setPlan(data?.plan || null);
    } catch (err) {
      setError(err.message || 'Could not load planner recommendations.');
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    loadPlan();
  }, [loadPlan]);

  const handleGenerate = async () => {
    setGenerating(true);
    setError('');
    try {
      const data = await api.makePlan(projectId);
      setPlan(data?.plan || null);
      toast.success(plan ? 'Plan regenerated' : 'Plan generated');
    } catch (err) {
      setError(err.message || 'Could not generate project plan.');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Card className="h-24 animate-pulse motion-reduce:animate-none bg-[#0C252C]/70" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Card key={i} className="h-28 animate-pulse motion-reduce:animate-none bg-[#0C252C]/70" />
          ))}
        </div>
      </div>
    );
  }

  const techStack = plan?.tech_stack || {};
  const modules = Array.isArray(plan?.modules) ? plan.modules : [];
  const timeline = Array.isArray(plan?.timeline) ? plan.timeline : [];
  const risks = Array.isArray(plan?.risks) ? plan.risks : [];

  return (
    <div className="space-y-6">
      {/* Header & Recommendation disclaimer */}
      <Card className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-base font-semibold text-[#F8FAFC]">
                AI Project Planner
              </h2>
              <Badge variant="indigo" className="gap-1">
                <Info className="h-3 w-3" />
                Recommendations, not requirements
              </Badge>
            </div>
            <p className="text-xs leading-relaxed text-[#9DBBC0]">
              Suggested stack, modules, timeline, and delivery risks derived from the current brief.
            </p>
          </div>

          <Button
            type="button"
            size="lg"
            onClick={handleGenerate}
            disabled={generating}
            className="shrink-0 w-full sm:w-auto"
          >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {plan ? 'Regenerating…' : 'Generating…'}
              </>
            ) : plan ? (
              <>
                <RefreshCw className="h-4 w-4" />
                Regenerate plan
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate plan
              </>
            )}
          </Button>
        </div>
      </Card>

      {generating && (
        <AnalyzingBanner
          title={plan ? 'Regenerating project plan…' : 'Generating project plan…'}
          subtitle="Drafting recommended stack, modules, timeline, and risks based on the latest brief."
        />
      )}

      {error && !generating && (
        <ErrorBanner message={error} onRetry={plan ? handleGenerate : loadPlan} />
      )}

      {!plan && !generating && !error ? (
        <Card className="flex flex-col items-center justify-center border-dashed border-slate-700 px-6 py-16 text-center shadow-none">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
            <Sparkles className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">
            No plan generated yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-[#9DBBC0]">
            Generate a starting technical plan with recommended stack, modules, timeline, and risks. All items are clearly labelled as recommendations, not requirements.
          </p>
          <div className="mt-6">
            <Button size="lg" onClick={handleGenerate} disabled={generating}>
              <Sparkles className="h-4 w-4" />
              Generate plan
            </Button>
          </div>
        </Card>
      ) : plan && (
        <div className="space-y-6">
          {/* Tech stack */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-indigo-400" />
                <h3 className="text-sm font-semibold text-[#F8FAFC]">
                  Suggested tech stack
                </h3>
              </div>
              <span className="text-[11px] font-medium text-[#9DBBC0]">
                Recommendations, not requirements
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STACK_META.map(({ key, label, icon: Icon }) => (
                <Card key={key} className="p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </div>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#F8FAFC]">
                    {techStack[key] || 'Not specified'}
                  </p>
                </Card>
              ))}
            </div>

            {techStack.reasoning && (
              <Card className="border-indigo-500/30 bg-indigo-500/10 p-4 shadow-none">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                  Reasoning
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {techStack.reasoning}
                </p>
              </Card>
            )}
          </section>

          {/* Modules */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <Boxes className="h-4 w-4 text-teal-400" />
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Recommended modules
              </h3>
            </div>

            {modules.length === 0 ? (
              <Card className="p-5 text-sm text-[#9DBBC0]">
                No modules suggested.
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {modules.map((mod, idx) => (
                  <Card key={idx} className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-sm font-semibold text-[#F8FAFC]">
                        {mod.name}
                      </h4>
                      {mod.priority && (
                        <Badge variant={priorityBadge(mod.priority)}>
                          {mod.priority}
                        </Badge>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#9DBBC0]">
                      {mod.description}
                    </p>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Timeline */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <CalendarRange className="h-4 w-4 text-indigo-400" />
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Estimated timeline
              </h3>
            </div>

            {timeline.length === 0 ? (
              <Card className="p-5 text-sm text-[#9DBBC0]">
                No timeline phases suggested.
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {timeline.map((phase, idx) => (
                  <Card
                    key={idx}
                    className="flex flex-col border-t-[3px] border-t-[#0F7F8A] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tabular-nums text-indigo-300">
                        Phase {idx + 1}
                      </span>
                      {phase.duration && (
                        <Badge variant="teal">{phase.duration}</Badge>
                      )}
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-[#F8FAFC]">
                      {phase.phase}
                    </h4>
                    {Array.isArray(phase.deliverables) && phase.deliverables.length > 0 && (
                      <ul className="mt-3 space-y-1.5 border-t border-slate-800 pt-3">
                        {phase.deliverables.map((d, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#9DBBC0]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Planning risks */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <h3 className="text-sm font-semibold text-[#F8FAFC]">
                Planning risks
              </h3>
            </div>

            {risks.length === 0 ? (
              <Card className="p-5 text-sm text-[#9DBBC0]">
                No planning risks listed.
              </Card>
            ) : (
              <Card className="p-5">
                <ul className="space-y-2.5">
                  {risks.map((risk, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-sm text-amber-100"
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <span className={cn('leading-relaxed')}>{risk}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
