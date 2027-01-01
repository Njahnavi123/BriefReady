import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  History,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { api } from '@/lib/api';
import { Badge, Button, Card } from '@/components/ui/primitives';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ErrorBanner } from '@/components/StatusViews';
import {
  BRIEF_FIELDS,
  cn,
  fieldStatusStyles,
  formatDateTime,
  formatFieldLabel,
} from '@/lib/utils';

function computeChanges(current, previous) {
  if (!previous) return [];
  const changes = [];
  for (const key of BRIEF_FIELDS) {
    const afterVal = (current.brief?.[key] ?? '').trim();
    const beforeVal = (previous.brief?.[key] ?? '').trim();
    const afterStatus = current.fields?.[key] ?? null;
    const beforeStatus = previous.fields?.[key] ?? null;

    if (afterVal !== beforeVal || afterStatus !== beforeStatus) {
      changes.push({
        field: key,
        beforeVal,
        afterVal,
        beforeStatus,
        afterStatus,
      });
    }
  }
  return changes;
}

export default function VersionHistoryTab({ projectId, refreshKey, onRestored }) {
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [pendingRestore, setPendingRestore] = useState(null);
  const [restoring, setRestoring] = useState(false);

  const loadVersions = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.versions(projectId);
      const list = Array.isArray(data) ? data : [];
      setVersions(list);
      if (list.length > 0 && !expandedId) {
        setExpandedId(list[0].id);
      }
    } catch (err) {
      setError(err.message || 'Could not load version history.');
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  useEffect(() => {
    loadVersions();
  }, [loadVersions, refreshKey]);

  const handleConfirmRestore = async () => {
    if (!pendingRestore) return;
    setRestoring(true);
    try {
      await api.restore(projectId, pendingRestore.id);
      toast.success(`Restored version v${pendingRestore.number}`);
      setPendingRestore(null);
      await onRestored();
      await loadVersions();
    } catch (err) {
      toast.error(err.message || 'Failed to restore version.');
    } finally {
      setRestoring(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[0, 1, 2].map((i) => (
          <Card key={i} className="h-24 animate-pulse motion-reduce:animate-none bg-[#111827]/70" />
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorBanner message={error} onRetry={loadVersions} />;
  }

  if (versions.length === 0) {
    return (
      <Card className="flex flex-col items-center justify-center border-dashed border-slate-700 px-6 py-16 text-center shadow-none">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
          <History className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">
          No versions recorded yet
        </h3>
        <p className="mt-1 max-w-sm text-sm text-[#94A3B8]">
          Changes saved to your brief or updated via client replies will appear in this timeline.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
          <History className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-[#F8FAFC]">
            Version history
          </h2>
          <p className="text-xs text-[#94A3B8]">
            Newest first. Expand any snapshot to inspect the brief and highlighted changes.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <ol className="relative ml-3 space-y-4 border-l border-slate-800 pl-6">
        {versions.map((version, index) => {
          const isLatest = index === 0;
          const previous = versions[index + 1] || null;
          const changes = computeChanges(version, previous);
          const changedFields = new Set(changes.map((c) => c.field));
          const expanded = expandedId === version.id;

          return (
            <li key={version.id} className="relative">
              {/* Timeline dot */}
              <span
                className={cn(
                  'absolute -left-[31px] top-5 h-3 w-3 rounded-full border-2 border-[#090D16]',
                  isLatest ? 'bg-[#6366F1]' : 'bg-slate-600'
                )}
                aria-hidden="true"
              />

              <Card
                className={cn(
                  'overflow-hidden transition-colors',
                  isLatest && 'border-indigo-500/40'
                )}
              >
                <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={isLatest ? 'default' : 'secondary'} className="tabular-nums font-semibold">
                        v{version.number}
                      </Badge>
                      {isLatest && (
                        <Badge variant="teal">Current</Badge>
                      )}
                      {previous && changes.length > 0 && (
                        <Badge variant="warning" className="tabular-nums">
                          {changes.length} {changes.length === 1 ? 'change' : 'changes'}
                        </Badge>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs text-[#94A3B8]">
                        <Clock className="h-3.5 w-3.5 text-slate-500" />
                        {formatDateTime(version.created_at)}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-medium text-[#F8FAFC]">
                      {version.summary || `Snapshot v${version.number}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!isLatest && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setPendingRestore(version)}
                        disabled={restoring}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Restore
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setExpandedId(expanded ? null : version.id)}
                    >
                      {expanded ? (
                        <>
                          Hide brief
                          <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          View brief
                          <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Changes diff summary (always shown compactly if expanded, or preview when collapsed) */}
                {expanded && (
                  <div className="border-t border-slate-800 bg-[#0B1220]/70 p-4 sm:p-5 space-y-5">
                    {changes.length > 0 && (
                      <div className="space-y-2.5">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                          Changes from v{previous.number}
                        </h3>
                        <div className="space-y-2">
                          {changes.map((c) => (
                            <div
                              key={c.field}
                              className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs"
                            >
                              <div className="flex flex-wrap items-center gap-2 font-semibold text-amber-200">
                                <span>{formatFieldLabel(c.field)}</span>
                                {c.beforeStatus !== c.afterStatus && c.afterStatus && (
                                  <span className="inline-flex items-center gap-1 font-normal text-slate-300">
                                    <span>{c.beforeStatus || 'missing'}</span>
                                    <ArrowRight className="h-3 w-3" />
                                    <span>{c.afterStatus}</span>
                                  </span>
                                )}
                              </div>
                              {c.beforeVal !== c.afterVal && (
                                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                  <div className="rounded-lg border border-red-500/25 bg-red-500/10 px-2.5 py-2 text-red-200/90">
                                    <span className="block text-[10px] uppercase tracking-wider text-red-300 mb-0.5">
                                      Previous
                                    </span>
                                    {c.beforeVal || '—'}
                                  </div>
                                  <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-2 text-emerald-200">
                                    <span className="block text-[10px] uppercase tracking-wider text-emerald-300 mb-0.5">
                                      This version
                                    </span>
                                    {c.afterVal || '—'}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                        Brief snapshot
                      </h3>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {BRIEF_FIELDS.map((key) => {
                          const val = version.brief?.[key] || '—';
                          const status = version.fields?.[key];
                          const st = status ? fieldStatusStyles(status) : null;
                          const isChanged = changedFields.has(key);
                          return (
                            <div
                              key={key}
                              className={cn(
                                'rounded-xl border p-3',
                                isChanged
                                  ? 'border-amber-500/40 bg-amber-500/10'
                                  : 'border-slate-800 bg-[#111827]'
                              )}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-[#F8FAFC]">
                                  {formatFieldLabel(key)}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  {isChanged && (
                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                                      Changed
                                    </span>
                                  )}
                                  {st && (
                                    <Badge className={cn('text-[10px] px-1.5 py-0', st.badge)}>
                                      {st.label}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              <p className="mt-1.5 whitespace-pre-wrap text-xs leading-relaxed text-[#94A3B8]">
                                {val}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            </li>
          );
        })}
      </ol>

      <ConfirmDialog
        open={Boolean(pendingRestore)}
        title={pendingRestore ? `Restore version v${pendingRestore.number}?` : 'Restore version?'}
        description={
          pendingRestore
            ? `This will restore the brief and fields from v${pendingRestore.number} and reload the project.`
            : ''
        }
        confirmLabel={
          restoring ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Restoring…
            </>
          ) : (
            'Restore version'
          )
        }
        loading={restoring}
        onCancel={() => !restoring && setPendingRestore(null)}
        onConfirm={handleConfirmRestore}
      />
    </div>
  );
}
