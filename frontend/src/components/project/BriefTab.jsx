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
  Printer,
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
  formatDate,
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

  const handleExportPdf = () => {
    window.print();
  };

  const toggleCheck = (idx) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <>
      {/* Clean white print-only brief view */}
      <article className="hidden print-only-brief">
        <div style={{ borderBottom: '2px solid #0f172a', paddingBottom: '12px', marginBottom: '20px' }}>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#475569', margin: 0 }}>
            BriefReady Project Brief
          </p>
          <h1 style={{ fontSize: '26px', fontWeight: 700, color: '#0f172a', margin: '6px 0 4px' }}>
            {project.name}
          </h1>
          <p style={{ fontSize: '12px', color: '#475569', margin: 0 }}>
            {project.client ? `Client: ${project.client}` : 'Client: Not specified'}
            {'  ·  '}
            {project.deadline ? `Deadline: ${formatDate(project.deadline)}` : 'Deadline: Not set'}
            {'  ·  '}
            {`Confidence: ${project.analysis?.confidence ?? 0}%`}
            {'  ·  '}
            {`Risk: ${project.analysis?.risk?.level ?? 'Low'}`}
          </p>
        </div>

        <div>
          {BRIEF_FIELDS.map((key) => {
            const status = fieldsStatus[key] || 'missing';
            const value = (draftBrief[key] ?? '').trim() || 'To Be Confirmed';
            return (
              <section
                key={key}
                style={{
                  marginBottom: '14px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid #e2e8f0',
                  breakInside: 'avoid',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <h2 style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                    {formatFieldLabel(key)}
                  </h2>
                  <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#475569' }}>
                    {status}
                  </span>
                </div>
                <p style={{ fontSize: '12.5px', lineHeight: 1.6, color: '#1e293b', whiteSpace: 'pre-wrap', margin: 0 }}>
                  {value}
                </p>
              </section>
            );
          })}
        </div>

        {checklist.length > 0 && (
          <section style={{ marginTop: '18px', breakInside: 'avoid' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>
              Deliverables checklist
            </h2>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', lineHeight: 1.7, color: '#1e293b' }}>
              {checklist.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </article>

      {/* Interactive screen view */}
      <div className="space-y-5 no-print">
        {/* Unsaved changes warning bar */}
        {isDirty && (
          <div
            className="flex flex-col gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            role="status"
          >
            <div className="flex items-center gap-2 text-sm text-amber-200">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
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
                className="border-amber-500/40 bg-[#0B1220] text-amber-200 hover:bg-amber-500/15"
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
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0D1322] px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/35 bg-indigo-500/15 text-indigo-300">
                    <FileEdit className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-[#F8FAFC]">
                      Editable project brief
                    </h2>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">
                      Edited fields are preserved even if you add client replies later.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleExportPdf}
                    className="h-9 px-3.5 text-sm font-medium"
                  >
                    <Printer className="h-4 w-4 text-slate-400" />
                    Export PDF
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCopyBrief}
                    className="h-9 px-3.5 text-sm font-medium"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-slate-400" />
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

              <div className="divide-y divide-slate-800/80 px-5 py-2 sm:px-6">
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
                          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-700/80 bg-[#0B1220] text-indigo-300">
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <Label
                            htmlFor={`brief-${key}`}
                            className="font-semibold text-[#F8FAFC]"
                          >
                            {formatFieldLabel(key)}
                          </Label>
                          <Badge className={cn('text-[11px] py-0 px-2 gap-1', st.badge)}>
                            <StatusIcon status={status} />
                            {st.label}
                          </Badge>
                          {changed && (
                            <span className="text-[11px] font-semibold text-amber-300">
                              Unsaved
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] tabular-nums text-[#94A3B8]">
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
                          'min-h-[72px] leading-relaxed',
                          changed && 'border-amber-500/60'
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
            <Card className="sticky top-6 overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-[#0D1322] px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal-500/35 bg-teal-500/15 text-teal-300">
                    <ListChecks className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC]">
                    Deliverables checklist
                  </h3>
                </div>
                <Badge variant="teal" className="tabular-nums">
                  {checklist.length}
                </Badge>
              </div>

              <div className="p-5">
                <p className="text-xs text-[#94A3B8]">
                  Confirmed deliverables and features from the client request.
                </p>

                {checklist.length === 0 ? (
                  <div className="mt-4 rounded-xl border border-dashed border-slate-700 bg-[#0B1220]/70 px-4 py-6 text-center text-xs text-[#94A3B8]">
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
                                ? 'border-emerald-500/35 bg-emerald-500/10 text-slate-400 line-through'
                                : 'border-slate-800 bg-[#0B1220] text-[#F8FAFC] hover:border-slate-700 hover:bg-slate-800/60'
                            )}
                          >
                            {checked ? (
                              <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            ) : (
                              <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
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
    </>
  );
}
