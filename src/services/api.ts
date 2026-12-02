import type { AnalyticsResponse, DashboardFilters, ServicesResponse } from '../types/api';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') || '/api';

async function requestJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    let errorMessage =
      response.status === 500
        ? "Unable to reach OpsPulse API (500). Make sure the backend is running via 'npm run dev' from the project root."
        : `Request failed (${response.status})`;
    try {
      const body = (await response.json()) as { error?: string };
      if (body.error) {
        errorMessage = body.error;
      }
    } catch {
      // Ignore JSON parse error on non-JSON error responses (e.g. Vite proxy 500)
    }
    throw new Error(errorMessage);
  }

  return (await response.json()) as T;
}

export function fetchServices(signal?: AbortSignal): Promise<ServicesResponse> {
  return requestJson<ServicesResponse>('/services', signal);
}

export function fetchAnalytics(
  filters: DashboardFilters,
  signal?: AbortSignal
): Promise<AnalyticsResponse> {
  const params = new URLSearchParams();
  if (filters.service && filters.service !== 'all') {
    params.set('service', filters.service);
  }
  if (filters.startDate) {
    params.set('startDate', filters.startDate);
  }
  if (filters.endDate) {
    params.set('endDate', filters.endDate);
  }
  if (filters.search.trim()) {
    params.set('search', filters.search.trim());
  }

  const query = params.toString();
  return requestJson<AnalyticsResponse>(`/analytics${query ? `?${query}` : ''}`, signal);
}

