'use client';
import Link from 'next/link';
import { formatDob, formatPhone } from '../../lib-frontend/format';

export default function PatientCardList({ patients }) {
  return (
    <ul className="space-y-2">
      {patients.map((p) => (
        <li key={p.patient_id}>
          <Link
            href={`/patients/${p.patient_id}`}
            className="block rounded-lg border border-slate-200 bg-white p-4 hover:border-brand-300 hover:bg-brand-50/50"
          >
            <div className="flex items-baseline justify-between gap-2">
              <div className="font-semibold text-slate-900">
                {p.last_name}, {p.first_name}
              </div>
              <span className="text-xs text-slate-500">{formatDob(p.date_of_birth)}</span>
            </div>
            <div className="mt-1 text-sm text-slate-600">
              {p.sex} · {formatPhone(p.phone_number)}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {p.city}{p.state ? `, ${p.state}` : ''}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
