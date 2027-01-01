import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const BRIEF_FIELDS = [
  'deliverables',
  'features',
  'users',
  'design',
  'timeline',
  'budget',
  'content',
  'deployment',
  'maintenance',
  'acceptance',
];

export const FIELD_LABELS = {
  deliverables: 'Deliverables',
  features: 'Features',
  users: 'Target Users',
  design: 'Design',
  timeline: 'Timeline',
  budget: 'Budget',
  content: 'Content',
  deployment: 'Deployment',
  maintenance: 'Maintenance',
  acceptance: 'Acceptance Criteria',
};

export const DEMO_REQUEST = 'Build a modern ecommerce website ASAP.';

export function formatFieldLabel(key) {
  return FIELD_LABELS[key] || key.charAt(0).toUpperCase() + key.slice(1);
}

export function formatDate(value) {
  if (!value) return 'Not set';
  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(value) {
  if (!value) return '—';
  const normalized =
    typeof value === 'string' && value.includes('T') && !/[zZ]|[+-]\d{2}:\d{2}$/.test(value)
      ? `${value}Z`
      : value;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatRelativeTime(value) {
  if (!value) return '—';
  const normalized =
    typeof value === 'string' && value.includes('T') && !/[zZ]|[+-]\d{2}:\d{2}$/.test(value)
      ? `${value}Z`
      : value;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return value;

  const diffSec = Math.round((Date.now() - date.getTime()) / 1000);
  if (diffSec < 45) return 'Just now';
  const diffMin = Math.round(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.round(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return formatDate(value);
}

export function riskStyles(level) {
  if (level === 'High') {
    return {
      badge: 'bg-red-500/15 text-red-300 border-red-500/35',
      dot: 'bg-red-400',
      text: 'text-red-300',
      bar: 'bg-red-500',
      soft: 'bg-red-500/10 border-red-500/30',
      stripe: 'border-l-red-500',
    };
  }
  if (level === 'Medium') {
    return {
      badge: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
      dot: 'bg-amber-400',
      text: 'text-amber-300',
      bar: 'bg-amber-500',
      soft: 'bg-amber-500/10 border-amber-500/30',
      stripe: 'border-l-amber-500',
    };
  }
  return {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    dot: 'bg-emerald-400',
    text: 'text-emerald-300',
    bar: 'bg-emerald-500',
    soft: 'bg-emerald-500/10 border-emerald-500/30',
    stripe: 'border-l-emerald-500',
  };
}

export function fieldStatusStyles(status) {
  if (status === 'confirmed') {
    return {
      label: 'Confirmed',
      badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
      card: 'border-emerald-500/30 bg-emerald-500/10',
      dot: 'bg-emerald-400',
      text: 'text-emerald-300',
    };
  }
  if (status === 'unclear') {
    return {
      label: 'Unclear',
      badge: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
      card: 'border-amber-500/30 bg-amber-500/10',
      dot: 'bg-amber-400',
      text: 'text-amber-300',
    };
  }
  return {
    label: 'Missing',
    badge: 'bg-red-500/15 text-red-300 border-red-500/35',
    card: 'border-red-500/30 bg-red-500/10',
    dot: 'bg-red-400',
    text: 'text-red-300',
  };
}

export function buildHighlightedSegments(text, entries) {
  if (!text) return [{ text: '', type: null }];
  const ranges = [];

  for (const entry of entries) {
    if (!entry.quote || !entry.quote.trim()) continue;
    const escaped = entry.quote
      .trim()
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .replace(/\s+/g, '\\s+');
    try {
      const regex = new RegExp(escaped, 'gi');
      let match;
      while ((match = regex.exec(text)) !== null) {
        if (match[0].length === 0) break;
        ranges.push({
          start: match.index,
          end: match.index + match[0].length,
          type: entry.type,
          title: entry.title || '',
        });
      }
    } catch {
      // Ignore malformed patterns safely
    }
  }

  if (ranges.length === 0) return [{ text, type: null }];

  const priority = { contradiction: 3, unclear: 2, confirmed: 1 };
  ranges.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    if (priority[b.type] !== priority[a.type]) return priority[b.type] - priority[a.type];
    return b.end - a.end;
  });

  const merged = [];
  for (const r of ranges) {
    const prev = merged[merged.length - 1];
    if (!prev || r.start >= prev.end) {
      merged.push(r);
    } else if (priority[r.type] > priority[prev.type] && r.end > prev.start) {
      merged[merged.length - 1] = {
        ...r,
        start: prev.start,
        end: Math.max(prev.end, r.end),
      };
    }
  }

  const segments = [];
  let cursor = 0;
  for (const r of merged) {
    if (r.start > cursor) {
      segments.push({ text: text.slice(cursor, r.start), type: null });
    }
    segments.push({
      text: text.slice(r.start, r.end),
      type: r.type,
      title: r.title,
    });
    cursor = r.end;
  }
  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), type: null });
  }
  return segments;
}

export function formatBriefAsPlainText(project) {
  const lines = [
    `PROJECT BRIEF: ${project.name}`,
    project.client ? `Client: ${project.client}` : null,
    project.deadline ? `Target Deadline: ${formatDate(project.deadline)}` : null,
    `Confidence: ${project.analysis?.confidence ?? 0}% | Risk: ${project.analysis?.risk?.level ?? 'Unknown'}`,
    '',
  ].filter((l) => l !== null);

  for (const key of BRIEF_FIELDS) {
    lines.push(`${formatFieldLabel(key).toUpperCase()}`);
    lines.push((project.brief?.[key] || 'To Be Confirmed').trim());
    lines.push('');
  }

  if (project.analysis?.checklist?.length) {
    lines.push('DELIVERABLES CHECKLIST');
    for (const item of project.analysis.checklist) {
      lines.push(`[ ] ${item}`);
    }
  }

  return lines.join('\n').trim();
}
