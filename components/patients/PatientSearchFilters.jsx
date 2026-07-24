'use client';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Label from '../ui/Label';

export default function PatientSearchFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [, startTransition] = useTransition();

  const [lastName, setLastName] = useState(sp.get('last_name') || '');
  const [dob, setDob] = useState(sp.get('date_of_birth') || '');
  const [phone, setPhone] = useState(sp.get('phone_number') || '');

  // Re-sync local state if the URL changes (e.g. browser back).
  useEffect(() => {
    setLastName(sp.get('last_name') || '');
    setDob(sp.get('date_of_birth') || '');
    setPhone(sp.get('phone_number') || '');
  }, [sp]);

  // Debounced URL update: 300ms after the last keystroke.
  useEffect(() => {
    const handle = setTimeout(() => {
      const next = new URLSearchParams();
      if (lastName.trim()) next.set('last_name', lastName.trim());
      if (dob)            next.set('date_of_birth', dob);
      if (phone.trim())   next.set('phone_number', phone.replace(/\D/g, '').slice(0, 10));
      const qs = next.toString();
      startTransition(() => {
        router.replace(qs ? `${pathname}?${qs}` : pathname);
      });
    }, 300);
    return () => clearTimeout(handle);
  }, [lastName, dob, phone, pathname, router]);

  function clearAll() {
    setLastName(''); setDob(''); setPhone('');
    startTransition(() => router.replace(pathname));
  }

  const hasAny = lastName || dob || phone;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="rounded-lg border border-slate-200 bg-white p-4"
      role="search"
      aria-label="Filter patients"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div>
          <Label htmlFor="filter-last_name">Last name</Label>
          <Input
            id="filter-last_name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="e.g. Doe"
            autoComplete="off"
          />
        </div>
        <div>
          <Label htmlFor="filter-dob">Date of birth</Label>
          <Input
            id="filter-dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="filter-phone" hint="10 digits">Phone</Label>
          <Input
            id="filter-phone"
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="5551234567"
          />
        </div>
      </div>
      {hasAny && (
        <div className="mt-3 flex justify-end">
          <Button type="button" variant="ghost" size="sm" onClick={clearAll}>
            Clear filters
          </Button>
        </div>
      )}
    </form>
  );
}
