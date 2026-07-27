'use client';
import Link from 'next/link';
import Button from '../ui/Button';

export default function NotFoundState({ message = 'Patient not found' }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-10 text-center">
      <h3 className="text-base font-semibold text-slate-900">{message}</h3>
      <p className="mt-1 text-sm text-slate-600">
        The record may have been removed, or the link is incorrect.
      </p>
      <div className="mt-4">
        <Button as={Link} href="/patients" variant="secondary">Back to patients</Button>
      </div>
    </div>
  );
}
