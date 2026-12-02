import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ServiceStat } from '../types/api';
import { formatCompactNumber, formatNumber } from '../utils/formatters';

interface ServiceBreakdownChartProps {
  serviceStats: ServiceStat[];
  comparisonMode: 'previous_period' | 'period_halves';
}

export function ServiceBreakdownChart({
  serviceStats,
  comparisonMode,
}: ServiceBreakdownChartProps) {
  const chartData = serviceStats.map((stat) => ({
    service: stat.service,
    totalUsage: stat.totalUsage,
    previousPeriodUsage: stat.previousPeriodUsage,
  }));

  const prevLabel =
    comparisonMode === 'period_halves' ? 'First-Half Usage' : 'Previous Period';

  return (
    <section
      aria-labelledby="service-breakdown-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="mb-4">
        <h2 id="service-breakdown-heading" className="text-base font-semibold text-slate-900">
          Service Breakdown
        </h2>
        <p className="text-sm text-slate-500">
          Total requests by service compared with {prevLabel.toLowerCase()}
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-slate-200 text-sm text-slate-500">
          No service breakdown data available.
        </div>
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 12, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis
                type="number"
                tickFormatter={formatCompactNumber}
                tick={{ fontSize: 12, fill: '#64748b' }}
                tickLine={false}
                axisLine={{ stroke: '#e2e8f0' }}
              />
              <YAxis
                type="category"
                dataKey="service"
                width={104}
                tick={{ fontSize: 12, fill: '#334155', fontWeight: 500 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(value: number, name: string) => [formatNumber(value), name]}
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderColor: '#e2e8f0',
                  borderRadius: '0.5rem',
                  fontSize: '12px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.08)',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Bar
                dataKey="totalUsage"
                name="Total Usage"
                fill="#2563eb"
                radius={[0, 4, 4, 0]}
                barSize={12}
              />
              <Bar
                dataKey="previousPeriodUsage"
                name={prevLabel}
                fill="#cbd5e1"
                radius={[0, 4, 4, 0]}
                barSize={12}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}

