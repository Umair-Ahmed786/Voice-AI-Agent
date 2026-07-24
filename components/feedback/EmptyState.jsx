'use client';
import Link from 'next/link';
import Button from '../ui/Button';

export default function EmptyState({ filtered }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="3" width="8" height="4" rx="1" />
          <path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2" />
        </svg>
      </div>
      <h3 className="text-base font-semibold text-slate-900">
        {filtered ? 'No patients match your filters' : 'No patients yet'}
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        {filtered
          ? 'Try clearing your search to see all patients.'
          : 'Create the first patient to get started.'}
      </p>
      <div className="mt-4">
        {filtered ? (
          <Button as={Link} href="/patients" variant="secondary">Clear filters</Button>
        ) : (
          <Button as={Link} href="/patients/new">+ New patient</Button>
        )}
      </div>
    </div>
  );
}
