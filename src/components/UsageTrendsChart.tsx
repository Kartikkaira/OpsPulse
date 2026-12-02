import { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DailyTrendPoint } from '../types/api';
import { formatCompactNumber, formatNumber, formatShortDate } from '../utils/formatters';

interface UsageTrendsChartProps {
  dailyTrends: DailyTrendPoint[];
  services: string[];
  selectedService: string;
}

const SERVICE_COLORS: Record<string, string> = {
  'web-gateway': '#2563eb',
  notifications: '#0d9488',
  search: '#e11d48',
  'auth-api': '#7c3aed',
  'payments-api': '#d97706',
  ledger: '#0284c7',
  'media-resize': '#65a30d',
  reports: '#64748b',
};

export function UsageTrendsChart({
  dailyTrends,
  services,
  selectedService,
}: UsageTrendsChartProps) {
  const [viewMode, setViewMode] = useState<'by_service' | 'aggregate'>('by_service');

  const isSingleService = selectedService !== 'all' || services.length === 1;
  const activeMode = isSingleService ? 'aggregate' : viewMode;

  const chartData = dailyTrends.map((point) => ({
    date: point.date,
    label: formatShortDate(point.date),
    totalRequests: point.totalRequests,
    ...point.services,
  }));

  return (
    <section
      aria-labelledby="usage-trends-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="usage-trends-heading" className="text-base font-semibold text-slate-900">
            Usage Trends
          </h2>
          <p className="text-sm text-slate-500">
            Daily request volume{selectedService !== 'all' ? ` for ${selectedService}` : ' across services'}
          </p>
        </div>

        {!isSingleService && (
          <div
            role="group"
            aria-label="Chart display mode"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('by_service')}
              aria-pressed={activeMode === 'by_service'}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                activeMode === 'by_service'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              By Service
            </button>
            <button
              type="button"
              onClick={() => setViewMode('aggregate')}
              aria-pressed={activeMode === 'aggregate'}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                activeMode === 'aggregate'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Total Aggregate
            </button>
          </div>
        )}
      </div>

      {chartData.length === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-slate-200 text-sm text-slate-500">
          No trend data available for the selected filters.
        </div>
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 12, fill: '#64748b' }}
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
                minTickGap={20}
              />
              <YAxis
                tickFormatter={formatCompactNumber}
                tick={{ fontSize: 12, fill: '#64748b' }}
                tickLine={false}
                axisLine={false}
                width={56}
              />
              <Tooltip
                formatter={(value: number, name: string) => [
                  `${formatNumber(value)} req`,
                  name === 'totalRequests' ? 'Total Requests' : name,
                ]}
                labelFormatter={(label) => `Date: ${label}`}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderColor: '#e2e8f0',
                  borderRadius: '0.5rem',
                  fontSize: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.08)',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />

              {activeMode === 'aggregate' ? (
                <Line
                  type="monotone"
                  dataKey="totalRequests"
                  name={selectedService !== 'all' ? selectedService : 'Total Requests'}
                  stroke="#2563eb"
                  strokeWidth={2.25}
                  dot={false}
                  activeDot={{ r: 5 }}
                />
              ) : (
                services.map((svc) => (
                  <Line
                    key={svc}
                    type="monotone"
                    dataKey={svc}
                    name={svc}
                    stroke={SERVICE_COLORS[svc] ?? '#475569'}
                    strokeWidth={1.8}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                ))
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

