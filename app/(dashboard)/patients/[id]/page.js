'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getPatient } from '../../../../lib-frontend/api';
import PatientDetail from '../../../../components/patients/PatientDetail';
import DeletePatientButton from '../../../../components/patients/DeletePatientButton';
import NotFoundState from '../../../../components/feedback/NotFoundState';
import ErrorBanner from '../../../../components/feedback/ErrorBanner';
import Spinner from '../../../../components/ui/Spinner';

export default function PatientDetailPage() {
  const { id } = useParams();
  const [state, setState] = useState({ loading: true, patient: null, error: null, notFound: false });

  useEffect(() => {
    let cancelled = false;
    setState({ loading: true, patient: null, error: null, notFound: false });
    (async () => {
      const { data, error, status } = await getPatient(id);
      if (cancelled) return;
      if (error) {
        if (status === 404) {
          setState({ loading: false, patient: null, error: null, notFound: true });
        } else {
          setState({ loading: false, patient: null, error, notFound: false });
        }
        return;
      }
      setState({ loading: false, patient: data, error: null, notFound: false });
    })();
    return () => { cancelled = true; };
  }, [id]);

  if (state.loading) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-500" role="status" aria-label="Loading patient">
        <Spinner />
      </div>
    );
  }
  if (state.notFound) return <NotFoundState />;
  if (state.error) {
    return <ErrorBanner title="Couldn't load patient" message={state.error.message} onRetry={() => window.location.reload()} />;
  }

  const p = state.patient;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Link href="/patients" className="text-sm text-slate-600 hover:text-slate-900">
          ← Back to patients
        </Link>
        <DeletePatientButton patient={p} />
      </div>
      <PatientDetail patient={p} />
    </div>
  );
}
