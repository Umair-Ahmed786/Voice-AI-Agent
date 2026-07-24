'use client';
import Link from 'next/link';
import Button from '../ui/Button';

export default function TopNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link
          href="/patients"
          className="flex items-center gap-2 text-slate-900 hover:text-slate-700"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-brand-700 text-white text-sm font-bold"
          >
            P
          </span>
          <span className="font-semibold tracking-tight">Patient Registry</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            href="/patients"
            className="hidden text-sm font-medium text-slate-700 hover:text-slate-900 sm:inline-flex sm:px-3 sm:py-2"
          >
            Patients
          </Link>
          <Button as={Link} href="/patients/new" size="sm" className="hidden sm:inline-flex">
            + New patient
          </Button>
          <Link
            href="/patients/new"
            aria-label="New patient"
            className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-700 text-white shadow-lg hover:bg-brand-800 sm:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </Link>
        </nav>
      </div>
    </header>
  );
}
