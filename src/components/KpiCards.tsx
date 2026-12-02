import { ArrowDownRight, ArrowUpRight, Layers, Server, TrendingUp, Zap } from 'lucide-react';
import type { AnalyticsKpis } from '../types/api';
import { formatCompactNumber, formatNumber, formatPercentChange } from '../utils/formatters';

interface KpiCardsProps {
  kpis: AnalyticsKpis;
  comparisonMode: 'previous_period' | 'period_halves';
  totalDays: number;
}

export function KpiCards({ kpis, comparisonMode, totalDays }: KpiCardsProps) {
  const change = kpis.usageChangePct;
  const isPositive = change !== null && change > 0;
  const isNegative = change !== null && change < 0;

  const comparisonLabel =
    comparisonMode === 'period_halves'
      ? '2nd half vs 1st half of range'
      : `vs previous ${totalDays}-day period`;

  return (
    <section aria-label="Key Performance Indicators" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* Total Usage */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500">Total Usage</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Layers className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
          {formatCompactNumber(kpis.totalUsage)}
        </p>
        <p className="mt-1 text-xs text-slate-500 tabular-nums">
          {formatNumber(kpis.totalUsage)} requests · {kpis.overallErrorRate.toFixed(2)}% avg error rate
        </p>
      </div>

      {/* Active Services */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500">Active Services</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <Server className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
          {kpis.activeServices}{' '}
          <span className="text-base font-normal text-slate-400">/ {kpis.totalServices}</span>
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Services reporting traffic in selected window
        </p>
      </div>

      {/* Highest Usage Service */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500">Highest Usage Service</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Zap className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <p className="mt-3 truncate text-2xl font-semibold tracking-tight text-slate-900">
          {kpis.highestUsageService ? kpis.highestUsageService.service : '—'}
        </p>
        <p className="mt-1 text-xs text-slate-500 tabular-nums">
          {kpis.highestUsageService
            ? `${formatCompactNumber(kpis.highestUsageService.usage)} requests (${kpis.highestUsageService.sharePct}% share)`
            : 'No service data available'}
        </p>
      </div>

      {/* Usage Change */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500">Usage Change</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <p
            className={`text-2xl font-semibold tracking-tight tabular-nums ${
              isPositive
                ? 'text-emerald-600'
                : isNegative
                  ? 'text-rose-600'
                  : 'text-slate-900'
            }`}
          >
            {formatPercentChange(change)}
          </p>
          {isPositive && <ArrowUpRight className="h-4 w-4 text-emerald-600" aria-hidden="true" />}
          {isNegative && <ArrowDownRight className="h-4 w-4 text-rose-600" aria-hidden="true" />}
        </div>
        <p className="mt-1 text-xs text-slate-500">{comparisonLabel}</p>
      </div>
    </section>
  );
}

