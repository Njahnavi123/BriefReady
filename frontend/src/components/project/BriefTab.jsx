import React, { useState } from 'react';
import { toast } from 'sonner';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  CheckCircle2,
  CheckSquare,
  CircleSlash,
  ClipboardCheck,
  Copy,
  FileEdit,
  FileText,
  HelpCircle,
  Layers,
  ListChecks,
  Loader2,
  Package,
  Palette,
  RotateCcw,
  Save,
  Server,
  Square,
  Users,
  Wallet,
  Wrench,
} from 'lucide-react';
import { api } from '@/lib/api';
import { Badge, Button, Card, Label, Textarea } from '@/components/ui/primitives';
import { ErrorBanner } from '@/components/StatusViews';
import {
  BRIEF_FIELDS,
  cn,
  fieldStatusStyles,
  formatBriefAsPlainText,
  formatFieldLabel,
} from '@/lib/utils';

const BRIEF_FIELD_MAX = 2000;

const FIELD_ICONS = {
  deliverables: Package,
  features: Layers,
  users: Users,
  design: Palette,
  timeline: CalendarClock,
  budget: Wallet,
  content: FileText,
  deployment: Server,
  maintenance: Wrench,
  acceptance: ClipboardCheck,
};

function StatusIcon({ status }) {
  if (status === 'confirmed') return <CheckCircle2 className="h-3 w-3" />;
  if (status === 'unclear') return <HelpCircle className="h-3 w-3" />;
  return <CircleSlash className="h-3 w-3" />;
}

export default function BriefTab({
  project,
  draftBrief,
  setDraftBrief,
  isDirty,
  onSaved,
}) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});

  const checklist = Array.isArray(project.analysis?.checklist)
    ? project.analysis.checklist
    : [];
  const fieldsStatus = project.analysis?.fields || {};

  const handleFieldChange = (key, value) => {
    setDraftBrief((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleReset = () => {
    const clean = {};
    for (const key of BRIEF_FIELDS) {
      clean[key] = project.brief?.[key] ?? '';
    }
    setDraftBrief(clean);
    setError('');
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const updated = await api.saveBrief(project.id, draftBrief);
      onSaved(updated);
      toast.success('Brief saved');
    } catch (err) {
      setError(err.message || 'Could not save brief changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopyBrief = async () => {
    const plainText = formatBriefAsPlainText({
      ...project,
      brief: draftBrief,
    });
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      toast.success('Brief copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to copy to clipboard.');
    }
  };

  const toggleCheck = (idx) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="space-y-5">
      {/* Unsaved changes warning bar */}
      {isDirty && (
        <div
          className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          role="status"
        >
          <div className="flex items-center gap-2 text-sm text-amber-950">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
            <span className="font-medium">
              You have unsaved changes to this brief.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReset}
              disabled={saving}
              className="border-amber-300 bg-white text-amber-900 hover:bg-amber-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Discard
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleSave}
              disabled={saving}
              className="font-semibold"
            >
              {saving ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save className="h-3.5 w-3.5" />
                  Save changes
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {error && <ErrorBanner message={error} onRetry={handleSave} />}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Editable 10-field brief */}
        <div className="space-y-5 lg:col-span-8">
          <Card className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-[#4F46E5]">
                  <FileEdit className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Editable project brief
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Edited fields are preserved even if you add client replies later.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCopyBrief}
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
                      Copy brief
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  onClick={handleSave}
                  disabled={saving || !isDirty}
                  className="h-9 px-4 text-sm font-semibold"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving…
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      Save
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="divide-y divide-slate-100 px-5 py-2 sm:px-6">
              {BRIEF_FIELDS.map((key) => {
                const Icon = FIELD_ICONS[key] || FileText;
                const value = draftBrief[key] ?? '';
                const status = fieldsStatus[key] || 'missing';
                const st = fieldStatusStyles(status);
                const changed = value !== (project.brief?.[key] ?? '');

                return (
                  <div key={key} className="py-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200/80 bg-slate-50 text-[#4F46E5]">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <Label
                          htmlFor={`brief-${key}`}
                          className="font-semibold text-slate-900"
                        >
                          {formatFieldLabel(key)}
                        </Label>
                        <Badge className={cn('text-[11px] py-0 px-2 gap-1', st.badge)}>
                          <StatusIcon status={status} />
                          {st.label}
                        </Badge>
                        {changed && (
                          <span className="text-[11px] font-semibold text-amber-700">
                            Unsaved
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] tabular-nums text-slate-400">
                        {value.length}/{BRIEF_FIELD_MAX}
                      </span>
                    </div>
                    <Textarea
                      id={`brief-${key}`}
                      rows={2}
                      value={value}
                      maxLength={BRIEF_FIELD_MAX}
                      disabled={saving}
                      onChange={(e) => handleFieldChange(key, e.target.value)}
                      className={cn(
                        'min-h-[72px] bg-slate-50/40 focus-visible:bg-white leading-relaxed',
                        changed && 'border-amber-300'
                      )}
                    />
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Deliverables checklist sidebar */}
        <div className="lg:col-span-4">
          <Card className="sticky top-20 overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-200/80 bg-teal-50 text-[#0D9488]">
                  <ListChecks className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Deliverables checklist
                </h3>
              </div>
              <Badge variant="teal" className="tabular-nums">
                {checklist.length}
              </Badge>
            </div>

            <div className="p-5">
              <p className="text-xs text-slate-500">
                Confirmed deliverables and features from the client request.
              </p>

              {checklist.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center text-xs text-slate-500">
                  No confirmed deliverables or features extracted yet.
                </div>
              ) : (
                <ul className="mt-4 space-y-2">
                  {checklist.map((item, idx) => {
                    const checked = Boolean(checkedItems[idx]);
                    return (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => toggleCheck(idx)}
                          className={cn(
                            'flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors',
                            checked
                              ? 'border-emerald-200/80 bg-emerald-50/50 text-slate-500 line-through'
                              : 'border-slate-200/80 bg-white text-slate-800 hover:bg-slate-50'
                          )}
                        >
                          {checked ? (
                            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          ) : (
                            <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                          )}
                          <span className="leading-snug">{item}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
