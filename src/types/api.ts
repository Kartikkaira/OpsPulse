export type ServiceStatus = 'Healthy' | 'Warning' | 'Critical';

export type InsightSeverity = 'critical' | 'warning' | 'info';

export type InsightType =
  | 'highest_usage'
  | 'largest_increase'
  | 'declining_usage'
  | 'daily_spike'
  | 'needs_investigation';

export interface DataQualityIssues {
  nullServiceNames: number;
  invalidDates: number;
  negativeUsageValues: number;
  missingUsageValues: number;
  duplicateRecords: number;
  sanitizedFields: number;
}

export interface DataQualityReport {
  totalRawRecords: number;
  validRecords: number;
  excludedRecords: number;
  issues: DataQualityIssues;
  notes: string[];
}

export interface ServiceStat {
  service: string;
  region: string;
  totalUsage: number;
  averageDailyUsage: number;
  previousPeriodUsage: number;
  percentageChange: number | null;
  totalErrors: number;
  errorRate: number;
  previousErrorRate: number;
  avgP95Ms: number | null;
  totalCostUsd: number;
  activeDays: number;
  status: ServiceStatus;
  statusReason: string;
}

export interface Insight {
  id: string;
  type: InsightType;
  severity: InsightSeverity;
  service?: string;
  title: string;
  message: string;
  metric?: string;
}

export interface DailyTrendPoint {
  date: string;
  totalRequests: number;
  totalErrors: number;
  services: Record<string, number>;
}

export interface AnalyticsKpis {
  totalUsage: number;
  previousTotalUsage: number;
  usageChangePct: number | null;
  activeServices: number;
  totalServices: number;
  highestUsageService: {
    service: string;
    usage: number;
    sharePct: number;
  } | null;
  overallErrorRate: number;
}

export interface AnalyticsResponse {
  dateRange: {
    startDate: string;
    endDate: string;
    totalDays: number;
  };
  comparisonPeriod: {
    startDate: string;
    endDate: string;
    mode: 'previous_period' | 'period_halves';
  };
  kpis: AnalyticsKpis;
  serviceStats: ServiceStat[];
  dailyTrends: DailyTrendPoint[];
  insights: Insight[];
  dataQuality: DataQualityReport;
}

export interface ServicesResponse {
  services: string[];
  count: number;
  dateBounds: {
    minDate: string;
    maxDate: string;
  };
}

export interface DashboardFilters {
  service: string;
  startDate: string;
  endDate: string;
  search: string;
}

