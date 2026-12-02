import { useCallback, useEffect, useState } from 'react';
import { fetchAnalytics, fetchServices } from '../services/api';
import type { AnalyticsResponse, DashboardFilters } from '../types/api';

const INITIAL_FILTERS: DashboardFilters = {
  service: 'all',
  startDate: '',
  endDate: '',
  search: '',
};

export function useDashboardData() {
  const [services, setServices] = useState<string[]>([]);
  const [dateBounds, setDateBounds] = useState<{ minDate: string; maxDate: string }>({
    minDate: '',
    maxDate: '',
  });
  const [filters, setFilters] = useState<DashboardFilters>(INITIAL_FILTERS);
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [refreshTick, setRefreshTick] = useState<number>(0);

  // Load service list and dataset date bounds on mount
  useEffect(() => {
    const controller = new AbortController();
    fetchServices(controller.signal)
      .then((res) => {
        setServices(res.services);
        setDateBounds(res.dateBounds);
        setFilters((prev) => ({
          ...prev,
          startDate: prev.startDate || res.dateBounds.minDate,
          endDate: prev.endDate || res.dateBounds.maxDate,
        }));
      })
      .catch((err: Error) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      });

    return () => controller.abort();
  }, []);

  // Load analytics whenever filters or refreshTick change
  useEffect(() => {
    const controller = new AbortController();
    if (!analytics) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }
    setError(null);

    fetchAnalytics(filters, controller.signal)
      .then((data) => {
        setAnalytics(data);
        setLastUpdated(new Date());
      })
      .catch((err: Error) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      })
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });

    return () => controller.abort();
  }, [filters, refreshTick]);

  const updateFilter = useCallback(
    <K extends keyof DashboardFilters>(key: K, value: DashboardFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const clearFilters = useCallback(() => {
    setFilters({
      service: 'all',
      startDate: dateBounds.minDate,
      endDate: dateBounds.maxDate,
      search: '',
    });
  }, [dateBounds]);

  const refresh = useCallback(() => {
    setRefreshTick((t) => t + 1);
  }, []);

  const hasActiveFilters =
    filters.service !== 'all' ||
    filters.search.trim() !== '' ||
    (dateBounds.minDate !== '' && filters.startDate !== dateBounds.minDate) ||
    (dateBounds.maxDate !== '' && filters.endDate !== dateBounds.maxDate);

  return {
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
  };
}

