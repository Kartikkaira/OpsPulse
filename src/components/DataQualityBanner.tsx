import { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import type { DataQualityReport } from '../types/api';

interface DataQualityBannerProps {
  report: DataQualityReport;
}

export function DataQualityBanner({ report }: DataQualityBannerProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-label="Data quality summary"
      className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 text-sm text-slate-700">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-slate-900">Data Quality:</strong>{' '}
            <span className="tabular-nums">{report.validRecords}</span> valid records loaded from{' '}
            <span className="tabular-nums">{report.totalRawRecords}</span> raw rows (
            <span className="font-medium text-amber-700 tabular-nums">
              {report.excludedRecords} excluded
            </span>
            ,{' '}
            <span className="font-medium text-slate-900 tabular-nums">
              {report.issues.sanitizedFields} fields sanitized
            </span>
            ).
          </span>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <span>{expanded ? 'Hide details' : 'View details'}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-3 border-t border-slate-100 pt-3">
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 sm:grid-cols-3 lg:grid-cols-6">
            <div className="rounded-md bg-slate-50 px-2.5 py-1.5">
              <span className="block text-slate-400">Null Services</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {report.issues.nullServiceNames}
              </span>
            </div>
            <div className="rounded-md bg-slate-50 px-2.5 py-1.5">
              <span className="block text-slate-400">Invalid Dates</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {report.issues.invalidDates}
              </span>
            </div>
            <div className="rounded-md bg-slate-50 px-2.5 py-1.5">
              <span className="block text-slate-400">Missing Usage</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {report.issues.missingUsageValues}
              </span>
            </div>
            <div className="rounded-md bg-slate-50 px-2.5 py-1.5">
              <span className="block text-slate-400">Negative Values</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {report.issues.negativeUsageValues}
              </span>
            </div>
            <div className="rounded-md bg-slate-50 px-2.5 py-1.5">
              <span className="block text-slate-400">Duplicates</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {report.issues.duplicateRecords}
              </span>
            </div>
            <div className="rounded-md bg-slate-50 px-2.5 py-1.5">
              <span className="block text-slate-400">Sanitized Fields</span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {report.issues.sanitizedFields}
              </span>
            </div>
          </div>
          {report.notes.length > 0 && (
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-slate-500">
              {report.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

