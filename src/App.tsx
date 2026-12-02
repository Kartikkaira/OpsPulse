import { AlertCircle } from 'lucide-react';
import { DataQualityBanner } from './components/DataQualityBanner';
import { FilterBar } from './components/FilterBar';
import { Header } from './components/Header';
import { KpiCards } from './components/KpiCards';
import { NeedsAttention } from './components/NeedsAttention';
import { ServiceBreakdownChart } from './components/ServiceBreakdownChart';
import { ServiceDetailsTable } from './components/ServiceDetailsTable';
import { UsageTrendsChart } from './components/UsageTrendsChart';
import { useDashboardData } from './hooks/useDashboardData';

export function App() {
  const {
    services,
    dateBounds,
    filters,
    analytics,
    loading,
    refreshing,
    error,
    lastUpdated,
    hasActiveFilters,
    updateFilter,
    clearFilters,
    refresh,
  } = useDashboardData();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header lastUpdated={lastUpdated} refreshing={refreshing} onRefresh={refresh} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <FilterBar
          services={services}
          dateBounds={dateBounds}
          filters={filters}
          hasActiveFilters={hasActiveFilters}
          onUpdateFilter={updateFilter}
          onClearFilters={clearFilters}
        />

        {error && (
          <div
            role="alert"
            className="flex items-center justify-between gap-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
              <span>Failed to load dashboard data: {error}</span>
            </div>
            <button
              type="button"
              onClick={refresh}
              className="rounded-md border border-rose-200 bg-white px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-100"
            >
              Retry
            </button>
          </div>
        )}

        {loading && !analytics ? (
          <div className="space-y-6" aria-busy="true" aria-label="Loading dashboard">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white p-5"
                />
              ))}
            </div>
            <div className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white" />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="h-80 animate-pulse rounded-xl border border-slate-200 bg-white" />
              <div className="h-80 animate-pulse rounded-xl border border-slate-200 bg-white" />
            </div>
          </div>
        ) : analytics ? (
          <>
            <KpiCards
              kpis={analytics.kpis}
              comparisonMode={analytics.comparisonPeriod.mode}
              totalDays={analytics.dateRange.totalDays}
            />

            <NeedsAttention insights={analytics.insights} />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <UsageTrendsChart
                dailyTrends={analytics.dailyTrends}
                services={analytics.serviceStats.map((s) => s.service)}
                selectedService={filters.service}
              />
              <ServiceBreakdownChart
                serviceStats={analytics.serviceStats}
                comparisonMode={analytics.comparisonPeriod.mode}
              />
            </div>

            <ServiceDetailsTable
              serviceStats={analytics.serviceStats}
              comparisonMode={analytics.comparisonPeriod.mode}
            />

            <DataQualityBanner report={analytics.dataQuality} />
          </>
        ) : null}
      </main>
    </div>
  );
}

export default App;

