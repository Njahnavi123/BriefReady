import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import {
  ArrowRight,
  Calendar,
  Clock,
  FolderOpen,
  Loader2,
  Plus,
  Trash2,
  User,
} from 'lucide-react';
import { api } from '@/lib/api';
import { Badge, Button, Card } from '@/components/ui/primitives';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ConfidenceRing } from '@/components/ConfidenceRing';
import { ErrorBanner } from '@/components/StatusViews';
import { cn, formatDate, formatRelativeTime, riskStyles } from '@/lib/utils';

function riskStripeClass(level) {
  if (level === 'High') return 'border-l-red-500';
  if (level === 'Medium') return 'border-l-amber-500';
  return 'border-l-emerald-500';
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.list();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Could not load projects.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      await api.remove(pendingDelete.id);
      setProjects((prev) => prev.filter((p) => p.id !== pendingDelete.id));
      toast.success(`Deleted "${pendingDelete.name}"`);
      setPendingDelete(null);
    } catch (err) {
      toast.error(err.message || 'Failed to delete project.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Projects
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Review analyzed requests, risk levels, and editable briefs.
          </p>
        </div>
        <Link to="/new">
          <Button size="lg" className="w-full sm:w-auto">
            <Plus className="h-4 w-4" />
            New project
          </Button>
        </Link>
      </div>

      {error && (
        <div className="mt-6">
          <ErrorBanner message={error} onRetry={loadProjects} />
        </div>
      )}

      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Card key={i} className="p-5 space-y-4">
              <div className="h-5 w-2/3 animate-pulse motion-reduce:animate-none rounded-md bg-slate-100" />
              <div className="h-4 w-1/2 animate-pulse motion-reduce:animate-none rounded-md bg-slate-100" />
              <div className="h-12 w-full animate-pulse motion-reduce:animate-none rounded-lg bg-slate-100" />
              <div className="h-4 w-1/3 animate-pulse motion-reduce:animate-none rounded-md bg-slate-100" />
            </Card>
          ))}
        </div>
      ) : !error && projects.length === 0 ? (
        <Card className="mt-8 flex flex-col items-center justify-center border-dashed border-slate-300 px-6 py-16 text-center shadow-none">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200/80 bg-blue-50 text-[#2563EB]">
            <FolderOpen className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">
            No projects yet
          </h2>
          <p className="mt-1 max-w-sm text-sm text-slate-600">
            Paste a client request to analyze what is confirmed, unclear, or missing before you start building.
          </p>
          <div className="mt-6">
            <Link to="/new">
              <Button size="lg">
                <Plus className="h-4 w-4" />
                Create your first project
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const riskLevel = project.analysis?.risk?.level || 'Low';
            const risk = riskStyles(riskLevel);
            const confidence = project.analysis?.confidence ?? 0;

            return (
              <Card
                key={project.id}
                className={cn(
                  'group relative flex flex-col justify-between overflow-hidden border-l-4 p-5 transition-all hover:border-slate-300 hover:shadow-card-hover',
                  riskStripeClass(riskLevel)
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      to={`/projects/${project.id}`}
                      className="min-w-0 flex-1 focus:outline-none"
                    >
                      <h2 className="truncate text-[15px] font-semibold text-slate-900 group-hover:text-[#2563EB] transition-colors">
                        {project.name}
                      </h2>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <User className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span className="truncate">
                          {project.client || 'No client specified'}
                        </span>
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() => setPendingDelete(project)}
                      className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                      aria-label={`Delete ${project.name}`}
                      title="Delete project"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/75 px-3.5 py-3">
                    <div>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        Risk level
                      </span>
                      <div className="mt-1">
                        <Badge className={cn('gap-1.5 font-semibold', risk.badge)}>
                          <span className={cn('h-1.5 w-1.5 rounded-full', risk.dot)} />
                          {riskLevel}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        Confidence
                      </span>
                      <ConfidenceRing value={confidence} size={46} strokeWidth={5} />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {formatDate(project.deadline)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      {formatRelativeTime(project.updated_at)}
                    </span>
                  </div>
                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline shrink-0"
                  >
                    Open
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete project?"
        description={
          pendingDelete
            ? `This will permanently delete "${pendingDelete.name}", including its analysis, client replies, and edited brief.`
            : ''
        }
        confirmLabel={
          deleting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Deleting…
            </>
          ) : (
            'Delete project'
          )
        }
        destructive
        loading={deleting}
        onCancel={() => !deleting && setPendingDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
