'use client';
import { formatDob, formatPhone, formatDateTime } from '../../lib-frontend/format';
import Link from 'next/link';
import Button from '../ui/Button';

function Row({ label, value }) {
  return (
    <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:gap-4">
      <dt className="w-44 shrink-0 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="text-sm text-slate-900">{value || '—'}</dd>
    </div>
  );
}

export default function PatientDetail({ patient }) {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              {patient.first_name} {patient.last_name}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Patient ID: <span className="font-mono text-xs">{patient.patient_id}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <Button as={Link} href={`/patients/${patient.patient_id}/edit`} variant="secondary">Edit</Button>
          </div>
        </div>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Identity</h2>
        <dl className="divide-y divide-slate-100">
          <Row label="First name" value={patient.first_name} />
          <Row label="Last name" value={patient.last_name} />
          <Row label="Date of birth" value={formatDob(patient.date_of_birth)} />
          <Row label="Sex" value={patient.sex} />
          <Row label="Phone" value={formatPhone(patient.phone_number)} />
          <Row label="Email" value={patient.email} />
        </dl>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Address</h2>
        <dl className="divide-y divide-slate-100">
          <Row label="Address line 1" value={patient.address_line_1} />
          <Row label="Address line 2" value={patient.address_line_2} />
          <Row label="City" value={patient.city} />
          <Row label="State" value={patient.state} />
          <Row label="ZIP code" value={patient.zip_code} />
        </dl>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Insurance</h2>
        <dl className="divide-y divide-slate-100">
          <Row label="Provider" value={patient.insurance_provider} />
          <Row label="Member ID" value={patient.insurance_member_id} />
        </dl>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Emergency contact</h2>
        <dl className="divide-y divide-slate-100">
          <Row label="Name" value={patient.emergency_contact_name} />
          <Row label="Phone" value={formatPhone(patient.emergency_contact_phone)} />
        </dl>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Preferences</h2>
        <dl className="divide-y divide-slate-100">
          <Row label="Preferred language" value={patient.preferred_language} />
        </dl>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Record</h2>
        <dl className="divide-y divide-slate-100">
          <Row label="Created" value={formatDateTime(patient.created_at)} />
          <Row label="Updated" value={formatDateTime(patient.updated_at)} />
        </dl>
      </section>
    </div>
  );
}
