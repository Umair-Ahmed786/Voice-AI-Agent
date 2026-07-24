'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getPatient, updatePatient } from '../../../../../lib-frontend/api';
import PatientForm from '../../../../../components/patients/PatientForm';
import NotFoundState from '../../../../../components/feedback/NotFoundState';
import ErrorBanner from '../../../../../components/feedback/ErrorBanner';
import Spinner from '../../../../../components/ui/Spinner';
import { useToast } from '../../../../../components/ui/Toast';

export default function EditPatientPage() {
  const { id } = useParams();
  const router = useRouter();
  const toast = useToast();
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

  async function handleSubmit(payload) {
    const { data, error } = await updatePatient(id, payload);
    if (error) return { error };
    toast.success('Changes saved');
    router.push(`/patients/${id}`);
    router.refresh();
    return { data };
  }

  if (state.loading) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-500" role="status" aria-label="Loading patient">
        <Spinner />
      </div>
    );
  }
  if (state.notFound) return <NotFoundState />;
  if (state.error) return <ErrorBanner title="Couldn't load patient" message={state.error.message} onRetry={() => window.location.reload()} />;

  return (
    <div className="space-y-4">
      <div>
        <Link href={`/patients/${id}`} className="text-sm text-slate-600 hover:text-slate-900">
          ← Back to patient
        </Link>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
          Edit {state.patient.first_name} {state.patient.last_name}
        </h1>
      </div>
      <PatientForm
        mode="edit"
        initialData={state.patient}
        onSubmit={handleSubmit}
        submitLabel="Save changes"
      />
    </div>
  );
}
