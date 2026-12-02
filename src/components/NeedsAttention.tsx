import { AlertOctagon, AlertTriangle, Info } from 'lucide-react';
import type { Insight, InsightSeverity } from '../types/api';

interface NeedsAttentionProps {
  insights: Insight[];
}

const SEVERITY_STYLES: Record<
  InsightSeverity,
  { container: string; badge: string; iconColor: string; label: string }
> = {
  critical: {
    container: 'border-rose-200 bg-rose-50/50',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    iconColor: 'text-rose-600',
    label: 'Critical',
  },
  warning: {
    container: 'border-amber-200 bg-amber-50/50',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    iconColor: 'text-amber-600',
    label: 'Warning',
  },
  info: {
    container: 'border-slate-200 bg-slate-50/60',
    badge: 'bg-slate-100 text-slate-700 border-slate-200',
    iconColor: 'text-blue-600',
    label: 'Insight',
  },
};

function SeverityIcon({ severity, className }: { severity: InsightSeverity; className: string }) {
  if (severity === 'critical') return <AlertOctagon className={className} aria-hidden="true" />;
  if (severity === 'warning') return <AlertTriangle className={className} aria-hidden="true" />;
  return <Info className={className} aria-hidden="true" />;
}

export function NeedsAttention({ insights }: NeedsAttentionProps) {
  return (
    <section
      aria-labelledby="needs-attention-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 id="needs-attention-heading" className="text-base font-semibold text-slate-900">
            Needs Attention
          </h2>
          <p className="text-sm text-slate-500">
            Automated operational signals calculated from the active dataset
          </p>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
          {insights.length} {insights.length === 1 ? 'signal' : 'signals'}
        </span>
      </div>

      {insights.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500">
          No anomalies or operational signals detected for the current selection.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {insights.map((insight) => {
            const style = SEVERITY_STYLES[insight.severity];
            return (
              <article
                key={insight.id}
                className={`flex items-start gap-3 rounded-lg border p-3.5 ${style.container}`}
              >
                <SeverityIcon severity={insight.severity} className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconColor}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">{insight.title}</h3>
                    <div className="flex items-center gap-1.5">
                      {insight.metric && (
                        <span className="rounded bg-white px-1.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-slate-200 tabular-nums">
                          {insight.metric}
                        </span>
                      )}
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${style.badge}`}
                      >
                        {style.label}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{insight.message}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

