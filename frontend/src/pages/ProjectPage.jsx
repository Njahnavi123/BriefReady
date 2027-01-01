import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Cpu,
  FileEdit,
  HelpCircle,
  History,
  SearchCheck,
  User,
} from 'lucide-react';
import { api } from '@/lib/api';
import { Badge, Card } from '@/components/ui/primitives';
import { ErrorBanner } from '@/components/StatusViews';
import AnalysisTab from '@/components/project/AnalysisTab';
import BriefTab from '@/components/project/BriefTab';
import QuestionsTab from '@/components/project/QuestionsTab';
import PlannerTab from '@/components/project/PlannerTab';
import VersionHistoryTab from '@/components/project/VersionHistoryTab';
import {
  BRIEF_FIELDS,
  cn,
  formatDate,
  formatRelativeTime,
  riskStyles,
} from '@/lib/utils';

const TABS = [
  { id: 'analysis', label: 'Analysis', icon: SearchCheck },
  { id: 'brief', label: 'Brief', icon: FileEdit },
  { id: 'questions', label: 'Questions', icon: HelpCircle },
  { id: 'planner', label: 'Planner', icon: Cpu },
  { id: 'history', label: 'Version history', icon: History },
];

function extractBriefDraft(project) {
  const out = {};
  for (const key of BRIEF_FIELDS) {
    out[key] = project?.brief?.[key] ?? '';
  }
  return out;
}

export default function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [draftBrief, setDraftBrief] = useState({});
  const [activeTab, setActiveTab] = useState('analysis');
  const [versionRefreshKey, setVersionRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProject = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.get(id);
      setProject(data);
      setDraftBrief(extractBriefDraft(data));
    } catch (err) {
      setError(err.message || 'Could not load this project.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadProject();
  }, [loadProject]);

  const isDirty = useMemo(() => {
    if (!project) return false;
    return BRIEF_FIELDS.some(
      (key) => (draftBrief[key] ?? '') !== (project.brief?.[key] ?? '')
    );
  }, [project, draftBrief]);

  useEffect(() => {
    if (!isDirty) return;
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const handleProjectUpdated = (updated) => {
    setProject(updated);
    setDraftBrief(extractBriefDraft(updated));
    setVersionRefreshKey((k) => k + 1);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-6">
        <div className="h-4 w-28 animate-pulse motion-reduce:animate-none rounded bg-slate-800" />
        <div className="h-8 w-1/3 animate-pulse motion-reduce:animate-none rounded-lg bg-slate-800" />
        <div className="h-10 w-80 animate-pulse motion-reduce:animate-none rounded-lg bg-slate-800" />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Card className="h-40 animate-pulse motion-reduce:animate-none bg-[#111827]/70 lg:col-span-4 shadow-none" />
          <Card className="h-40 animate-pulse motion-reduce:animate-none bg-[#111827]/70 lg:col-span-8 shadow-none" />
        </div>
        <Card className="h-48 animate-pulse motion-reduce:animate-none bg-[#111827]/70 shadow-none" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>
        <div className="mt-6">
          <ErrorBanner
            message={error || 'Project not found.'}
            onRetry={loadProject}
          />
        </div>
      </div>
    );
  }

  const riskLevel = project.analysis?.risk?.level || 'Low';
  const rStyle = riskStyles(riskLevel);
  const questionCount = project.analysis?.questions?.length ?? 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-9 print-reset">
      {/* Breadcrumb */}
      <Link
        to="/projects"
        className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      {/* Header */}
      <div className="no-print mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-[26px]">
            {project.name}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#94A3B8]">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-slate-500" />
              {project.client || 'No client specified'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              {project.deadline ? `Due ${formatDate(project.deadline)}` : 'No deadline'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              Updated {formatRelativeTime(project.updated_at)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Badge className={cn('gap-1.5 px-3 py-1', rStyle.badge)}>
            <span className={cn('h-1.5 w-1.5 rounded-full', rStyle.dot)} />
            {riskLevel} Risk
          </Badge>
          <Badge variant="default" className="px-3 py-1 tabular-nums">
            {project.analysis?.confidence ?? 0}% confidence
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="no-print mt-6 flex items-center gap-1 overflow-x-auto border-b border-slate-800"
        role="tablist"
        aria-label="Project workspace tabs"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'relative inline-flex items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors',
                active
                  ? 'text-[#F8FAFC]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              )}
            >
              <Icon className={cn('h-4 w-4', active ? 'text-indigo-400' : 'text-slate-500')} />
              <span>{tab.label}</span>
              {tab.id === 'brief' && isDirty && (
                <span
                  className="h-2 w-2 rounded-full bg-amber-400"
                  title="Unsaved changes"
                />
              )}
              {tab.id === 'questions' && questionCount > 0 && (
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums leading-none',
                    active
                      ? 'bg-indigo-500/20 text-indigo-300'
                      : 'bg-slate-800 text-[#94A3B8]'
                  )}
                >
                  {questionCount}
                </span>
              )}
              {active && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#6366F1]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="mt-6 print-reset">
        {activeTab === 'analysis' && <AnalysisTab project={project} />}
        {activeTab === 'brief' && (
          <BriefTab
            project={project}
            draftBrief={draftBrief}
            setDraftBrief={setDraftBrief}
            isDirty={isDirty}
            onSaved={handleProjectUpdated}
          />
        )}
        {activeTab === 'questions' && (
          <QuestionsTab
            project={project}
            onRefreshed={handleProjectUpdated}
          />
        )}
        {activeTab === 'planner' && <PlannerTab projectId={project.id} />}
        {activeTab === 'history' && (
          <VersionHistoryTab
            projectId={project.id}
            refreshKey={versionRefreshKey}
            onRestored={loadProject}
          />
        )}
      </div>
    </div>
  );
}
