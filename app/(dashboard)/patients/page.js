'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { listPatients } from '../../../lib-frontend/api';
import PatientSearchFilters from '../../../components/patients/PatientSearchFilters';
import PatientTable from '../../../components/patients/PatientTable';
import PatientCardList from '../../../components/patients/PatientCardList';
import ErrorBanner from '../../../components/feedback/ErrorBanner';
import EmptyState from '../../../components/feedback/EmptyState';
import { TableSkeleton } from '../../../components/ui/Skeleton';

// useSearchParams() requires a Suspense boundary in Next 14. We split
// the data-fetching body into PatientsListBody and wrap it here.
export default function PatientsListPage() {
  return (
    <Suspense fallback={<PatientsListFallback />}>
      <PatientsListBody />
    </Suspense>
  );
}

function PatientsListFallback() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-40 rounded bg-slate-200 animate-pulse" />
      <div className="h-24 rounded-lg border border-slate-200 bg-white animate-pulse" />
      <TableSkeleton rows={6} cols={5} />
    </div>
  );
}

function PatientsListBody() {
  const sp = useSearchParams();
  const [patients, setPatients] = useState(null); // null = loading
  const [error, setError] = useState(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setPatients(null);
    setError(null);
    const params = {
      last_name:     sp.get('last_name') || undefined,
      date_of_birth: sp.get('date_of_birth') || undefined,
      phone_number:  sp.get('phone_number') || undefined,
    };
    (async () => {
      const { data, error } = await listPatients(params);
      if (cancelled) return;
      if (error) { setError(error); setPatients([]); return; }
      setPatients(data || []);
    })();
    return () => { cancelled = true; };
  }, [sp, retryKey]);

  const filtered = !!(sp.get('last_name') || sp.get('date_of_birth') || sp.get('phone_number'));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Patients</h1>
          <p className="text-sm text-slate-600">Search, view, and manage registered patients.</p>
        </div>
        <div className="text-sm text-slate-500" aria-live="polite">
          {patients && patients.length > 0 && (
            <span>{patients.length} {patients.length === 1 ? 'patient' : 'patients'}</span>
          )}
        </div>
      </div>

      <PatientSearchFilters />

      {error && (
        <ErrorBanner
          title="Couldn't load patients"
          message={error.message}
          onRetry={() => setRetryKey((k) => k + 1)}
        />
      )}

      {patients === null ? (
        <TableSkeleton rows={6} cols={5} />
      ) : patients.length === 0 ? (
        <EmptyState filtered={filtered} />
      ) : (
        <>
          <div className="hidden sm:block">
            <PatientTable patients={patients} />
          </div>
          <div className="sm:hidden">
            <PatientCardList patients={patients} />
          </div>
        </>
      )}
    </div>
  );
}
