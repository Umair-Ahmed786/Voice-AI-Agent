'use client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import PatientForm from '../../../../components/patients/PatientForm';
import { createPatient } from '../../../../lib-frontend/api';
import { useToast } from '../../../../components/ui/Toast';

export default function NewPatientPage() {
  const router = useRouter();
  const toast = useToast();

  async function handleSubmit(payload) {
    const { data, error } = await createPatient(payload);
    if (error) {
      // The form's own field-level validation already catches most issues;
      // surface the server's message as a top-level banner for anything
      // it couldn't (e.g. an unexpected 500, or a server-only field rule).
      return { error };
    }
    toast.success(`Patient ${data.first_name} ${data.last_name} created`);
    router.push(`/patients/${data.patient_id}`);
    router.refresh();
    return { data };
  }

  return (
    <div className="space-y-4">
      <div>
        <Link href="/patients" className="text-sm text-slate-600 hover:text-slate-900">
          ← Back to patients
        </Link>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">New patient</h1>
        <p className="text-sm text-slate-600">
          Required fields are marked with <span className="text-rose-600">*</span>.
        </p>
      </div>
      <PatientForm mode="create" onSubmit={handleSubmit} submitLabel="Create patient" />
    </div>
  );
}
