import { Calendar, Filter, RotateCcw, Search } from 'lucide-react';
import type { DashboardFilters } from '../types/api';

interface FilterBarProps {
  services: string[];
  dateBounds: { minDate: string; maxDate: string };
  filters: DashboardFilters;
  hasActiveFilters: boolean;
  onUpdateFilter: <K extends keyof DashboardFilters>(key: K, value: DashboardFilters[K]) => void;
  onClearFilters: () => void;
}

export function FilterBar({
  services,
  dateBounds,
  filters,
  hasActiveFilters,
  onUpdateFilter,
  onClearFilters,
}: FilterBarProps) {
  return (
    <section
      aria-label="Dashboard filters"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        {/* Search by service name */}
        <div className="lg:col-span-4">
          <label htmlFor="filter-search" className="mb-1.5 block text-xs font-medium text-slate-600">
            Search Service
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="filter-search"
              type="search"
              value={filters.search}
              onChange={(e) => onUpdateFilter('search', e.target.value)}
              placeholder="Filter by service name..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        {/* Service dropdown */}
        <div className="lg:col-span-3">
          <label htmlFor="filter-service" className="mb-1.5 block text-xs font-medium text-slate-600">
            Service
          </label>
          <div className="relative">
            <Filter
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <select
              id="filter-service"
              value={filters.service}
              onChange={(e) => onUpdateFilter('service', e.target.value)}
              className="w-full appearance-none rounded-lg border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-8 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="all">All Services</option>
              {services.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Start Date */}
        <div className="lg:col-span-2">
          <label htmlFor="filter-start" className="mb-1.5 block text-xs font-medium text-slate-600">
            Start Date
          </label>
          <div className="relative">
            <Calendar
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="filter-start"
              type="date"
              value={filters.startDate}
              min={dateBounds.minDate || undefined}
              max={filters.endDate || dateBounds.maxDate || undefined}
              onChange={(e) => onUpdateFilter('startDate', e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        {/* End Date */}
        <div className="lg:col-span-2">
          <label htmlFor="filter-end" className="mb-1.5 block text-xs font-medium text-slate-600">
            End Date
          </label>
          <div className="relative">
            <Calendar
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="filter-end"
              type="date"
              value={filters.endDate}
              min={filters.startDate || dateBounds.minDate || undefined}
              max={dateBounds.maxDate || undefined}
              onChange={(e) => onUpdateFilter('endDate', e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 py-2 pl-9 pr-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        {/* Clear button */}
        <div className="lg:col-span-1">
          <button
            type="button"
            onClick={onClearFilters}
            disabled={!hasActiveFilters}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-45"
            title="Reset all filters"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>
    </section>
  );
}

