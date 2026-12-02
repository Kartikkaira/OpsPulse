import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { ServiceStat, ServiceStatus } from '../types/api';
import { formatNumber, formatPercentChange } from '../utils/formatters';

interface ServiceDetailsTableProps {
  serviceStats: ServiceStat[];
  comparisonMode: 'previous_period' | 'period_halves';
}

type SortKey =
  | 'service'
  | 'totalUsage'
  | 'averageDailyUsage'
  | 'previousPeriodUsage'
  | 'percentageChange'
  | 'status';

type SortDirection = 'ascending' | 'descending';

const STATUS_BADGE: Record<ServiceStatus, string> = {
  Healthy: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Warning: 'bg-amber-50 text-amber-800 border-amber-200',
  Critical: 'bg-rose-50 text-rose-700 border-rose-200',
};

const STATUS_DOT: Record<ServiceStatus, string> = {
  Healthy: 'bg-emerald-500',
  Warning: 'bg-amber-500',
  Critical: 'bg-rose-500',
};

const STATUS_RANK: Record<ServiceStatus, number> = {
  Critical: 3,
  Warning: 2,
  Healthy: 1,
};

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

export function ServiceDetailsTable({
  serviceStats,
  comparisonMode,
}: ServiceDetailsTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('totalUsage');
  const [sortDirection, setSortDirection] = useState<SortDirection>('descending');
  const [announcement, setAnnouncement] = useState<string>('');

  const handleSort = (key: SortKey, label: string) => {
    let nextDirection: SortDirection = 'descending';
    if (sortKey === key) {
      nextDirection = sortDirection === 'ascending' ? 'descending' : 'ascending';
    } else {
      nextDirection = key === 'service' ? 'ascending' : 'descending';
    }
    setSortKey(key);
    setSortDirection(nextDirection);
    setAnnouncement(`Sorted by ${label}, ${nextDirection}, ${serviceStats.length} rows`);
  };

  const sortedStats = useMemo(() => {
    const factor = sortDirection === 'ascending' ? 1 : -1;
    return [...serviceStats].sort((a, b) => {
      switch (sortKey) {
        case 'service':
          return factor * collator.compare(a.service, b.service);
        case 'status':
          return factor * (STATUS_RANK[a.status] - STATUS_RANK[b.status]);
        case 'percentageChange': {
          const va = a.percentageChange ?? -Infinity;
          const vb = b.percentageChange ?? -Infinity;
          return factor * (va - vb);
        }
        default:
          return factor * (a[sortKey] - b[sortKey]);
      }
    });
  }, [serviceStats, sortKey, sortDirection]);

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />;
    }
    return sortDirection === 'ascending' ? (
      <ArrowUp className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
    );
  };

  const prevColumnLabel =
    comparisonMode === 'period_halves' ? 'First-Half Usage' : 'Previous Period';

  const columns: Array<{ key: SortKey; label: string; align: 'left' | 'right' }> = [
    { key: 'service', label: 'Service', align: 'left' },
    { key: 'totalUsage', label: 'Total Usage', align: 'right' },
    { key: 'averageDailyUsage', label: 'Avg Daily Usage', align: 'right' },
    { key: 'previousPeriodUsage', label: prevColumnLabel, align: 'right' },
    { key: 'percentageChange', label: '% Change', align: 'right' },
    { key: 'status', label: 'Status', align: 'left' },
  ];

  return (
    <section
      aria-labelledby="service-details-heading"
      className="rounded-xl border border-slate-200 bg-white shadow-xs"
    >
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 id="service-details-heading" className="text-base font-semibold text-slate-900">
          Service Details
        </h2>
        <p className="text-sm text-slate-500">
          Click column headers to sort by usage, percentage change, or health status
        </p>
      </div>

      {/* Screen-reader live announcement for sort updates */}
      <div role="status" className="sr-only-live">
        {announcement}
      </div>

      {sortedStats.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-500">
          No services match the current filter criteria.
        </div>
      ) : (
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="service-details-heading"
          className="table-scroll-region"
        >
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Service usage, period comparison, and health status details
            </caption>
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                {columns.map((col) => {
                  const isSorted = sortKey === col.key;
                  return (
                    <th
                      key={col.key}
                      scope="col"
                      aria-sort={isSorted ? sortDirection : undefined}
                      className="border-b border-slate-200 p-0"
                    >
                      <button
                        type="button"
                        aria-description="Sortable"
                        onClick={() => handleSort(col.key, col.label)}
                        className={`flex w-full items-center gap-1.5 px-5 py-3 text-xs font-semibold uppercase tracking-wider transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 ${
                          col.align === 'right' ? 'justify-end' : 'justify-start'
                        } ${isSorted ? 'text-slate-900' : 'text-slate-600'}`}
                      >
                        <span>{col.label}</span>
                        {renderSortIcon(col.key)}
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {sortedStats.map((stat) => {
                const pct = stat.percentageChange;
                const pctColor =
                  pct === null
                    ? 'text-slate-400'
                    : pct > 0
                      ? 'text-emerald-600'
                      : pct < 0
                        ? 'text-rose-600'
                        : 'text-slate-600';

                return (
                  <tr key={stat.service} className="transition hover:bg-slate-50/80">
                    <th scope="row" className="px-5 py-3.5 font-medium text-slate-900">
                      <div>{stat.service}</div>
                      <div className="text-xs font-normal text-slate-400">
                        {stat.region} · {stat.errorRate.toFixed(2)}% err
                        {stat.avgP95Ms !== null ? ` · ${Math.round(stat.avgP95Ms)}ms p95` : ''}
                      </div>
                    </th>
                    <td className="px-5 py-3.5 text-right font-medium text-slate-900 tabular-nums">
                      {formatNumber(stat.totalUsage)}
                    </td>
                    <td className="px-5 py-3.5 text-right text-slate-600 tabular-nums">
                      {formatNumber(stat.averageDailyUsage)}
                    </td>
                    <td className="px-5 py-3.5 text-right text-slate-600 tabular-nums">
                      {formatNumber(stat.previousPeriodUsage)}
                    </td>
                    <td className={`px-5 py-3.5 text-right font-semibold tabular-nums ${pctColor}`}>
                      {formatPercentChange(pct)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        title={stat.statusReason}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE[stat.status]}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[stat.status]}`}
                          aria-hidden="true"
                        />
                        {stat.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

