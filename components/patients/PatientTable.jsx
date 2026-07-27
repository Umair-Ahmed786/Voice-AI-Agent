'use client';
import { useRouter } from 'next/navigation';
import { formatDob, formatPhone } from '../../lib-frontend/format';

export default function PatientTable({ patients }) {
  const router = useRouter();
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
            <tr>
              <th scope="col" className="px-4 py-3">Name</th>
              <th scope="col" className="px-4 py-3">DOB</th>
              <th scope="col" className="px-4 py-3">Sex</th>
              <th scope="col" className="px-4 py-3">Phone</th>
              <th scope="col" className="px-4 py-3">City, State</th>
              <th scope="col" className="px-4 py-3"><span className="sr-only">Action</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {patients.map((p) => (
              <tr
                key={p.patient_id}
                tabIndex={0}
                onClick={() => router.push(`/patients/${p.patient_id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    router.push(`/patients/${p.patient_id}`);
                  }
                }}
                className="cursor-pointer hover:bg-slate-50 focus:bg-slate-50"
              >
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-900">
                    {p.last_name}, {p.first_name}
                  </div>
                  {p.email && <div className="text-xs text-slate-500">{p.email}</div>}
                </td>
                <td className="px-4 py-3 text-slate-700">{formatDob(p.date_of_birth)}</td>
                <td className="px-4 py-3 text-slate-700">{p.sex}</td>
                <td className="px-4 py-3 text-slate-700">{formatPhone(p.phone_number)}</td>
                <td className="px-4 py-3 text-slate-700">
                  {p.city}{p.state ? `, ${p.state}` : ''}
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-brand-700 text-xs font-medium">View →</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
