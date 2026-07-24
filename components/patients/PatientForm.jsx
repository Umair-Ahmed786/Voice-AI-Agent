'use client';
import { useState } from 'react';
import Input from '../ui/Input';
import Label from '../ui/Label';
import Select from '../ui/Select';
import Button from '../ui/Button';
import FieldError from '../ui/FieldError';
import Spinner from '../ui/Spinner';
import { SEX_OPTIONS, STATE_OPTIONS, validatePatientFields } from '../../lib-frontend/validate';

const empty = {
  first_name: '',
  last_name: '',
  date_of_birth: '',
  sex: '',
  phone_number: '',
  email: '',
  address_line_1: '',
  address_line_2: '',
  city: '',
  state: '',
  zip_code: '',
  insurance_provider: '',
  insurance_member_id: '',
  preferred_language: 'English',
  emergency_contact_name: '',
  emergency_contact_phone: '',
};

function dobOf(patient) {
  if (!patient) return '';
  return String(patient.date_of_birth || '').slice(0, 10);
}

export default function PatientForm({
  mode, // 'create' | 'edit'
  initialData,
  onSubmit,
  submitLabel,
  topError,
}) {
  const [data, setData] = useState(() => {
    if (mode === 'edit' && initialData) {
      return {
        ...empty,
        ...initialData,
        date_of_birth: dobOf(initialData),
        email: initialData.email || '',
        address_line_2: initialData.address_line_2 || '',
        insurance_provider: initialData.insurance_provider || '',
        insurance_member_id: initialData.insurance_member_id || '',
        preferred_language: initialData.preferred_language || 'English',
        emergency_contact_name: initialData.emergency_contact_name || '',
        emergency_contact_phone: initialData.emergency_contact_phone || '',
      };
    }
    return empty;
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  function set(field, value) {
    setData((d) => ({ ...d, [field]: value }));
    // Clear this field's error on edit.
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined, form: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);

    // Trim and normalize state for the server.
    const payload = {
      ...data,
      first_name: data.first_name.trim(),
      last_name: data.last_name.trim(),
      phone_number: data.phone_number.replace(/\D/g, ''),
      emergency_contact_phone: data.emergency_contact_phone
        ? data.emergency_contact_phone.replace(/\D/g, '')
        : '',
      email: data.email.trim() || null,
      address_line_2: data.address_line_2.trim() || null,
      insurance_provider: data.insurance_provider.trim() || null,
      insurance_member_id: data.insurance_member_id.trim() || null,
      emergency_contact_name: data.emergency_contact_name.trim() || null,
    };

    const fieldErrors = validatePatientFields(
      payload,
      { partial: mode === 'edit' }
    );
    if (Object.values(fieldErrors).some(Boolean)) {
      setErrors(fieldErrors);
      setBusy(false);
      // Focus the first invalid field for keyboard users.
      const firstBad = Object.keys(fieldErrors).find((k) => fieldErrors[k]);
      if (firstBad && typeof window !== 'undefined') {
        const el = document.getElementById(`field-${firstBad}`);
        el?.focus?.();
      }
      return;
    }

    // Strip the empty optionals to null so the backend stores NULL, not ''.
    const clean = Object.fromEntries(
      Object.entries(payload).map(([k, v]) => [k, v === '' ? null : v])
    );

    const { error } = await onSubmit(clean);
    setBusy(false);
    if (error && !Object.keys(errors).length) {
      // Server returned an error we don't have a field mapping for.
      setErrors({ form: error.message || 'Submission failed' });
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {topError && <FieldError id="form-top" message={topError} />}
      {errors.form && (
        <div role="alert" className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
          {errors.form}
        </div>
      )}

      {/* Identity */}
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">Identity</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="first_name" label="First name" required error={errors.first_name}>
            <Input id="field-first_name" value={data.first_name} onChange={(e) => set('first_name', e.target.value)} invalid={!!errors.first_name} autoComplete="given-name" />
          </Field>
          <Field id="last_name" label="Last name" required error={errors.last_name}>
            <Input id="field-last_name" value={data.last_name} onChange={(e) => set('last_name', e.target.value)} invalid={!!errors.last_name} autoComplete="family-name" />
          </Field>
          <Field id="date_of_birth" label="Date of birth" required error={errors.date_of_birth}>
            <Input id="field-date_of_birth" type="date" value={data.date_of_birth} onChange={(e) => set('date_of_birth', e.target.value)} invalid={!!errors.date_of_birth} />
          </Field>
          <Field id="sex" label="Sex" required error={errors.sex}>
            <Select id="field-sex" value={data.sex} onChange={(e) => set('sex', e.target.value)} invalid={!!errors.sex}>
              <option value="">Select…</option>
              {SEX_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
          </Field>
          <Field id="phone_number" label="Phone" required error={errors.phone_number} hint="10 digits">
            <Input id="field-phone_number" type="tel" inputMode="numeric" value={data.phone_number} onChange={(e) => set('phone_number', e.target.value.replace(/\D/g, '').slice(0, 10))} invalid={!!errors.phone_number} autoComplete="tel" />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <Input id="field-email" type="email" value={data.email} onChange={(e) => set('email', e.target.value)} invalid={!!errors.email} autoComplete="email" />
          </Field>
        </div>
      </section>

      {/* Address */}
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">Address</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          <Field id="address_line_1" label="Address line 1" required error={errors.address_line_1} className="sm:col-span-2 md:col-span-3">
            <Input id="field-address_line_1" value={data.address_line_1} onChange={(e) => set('address_line_1', e.target.value)} invalid={!!errors.address_line_1} autoComplete="address-line1" />
          </Field>
          <Field id="address_line_2" label="Address line 2" error={errors.address_line_2} className="sm:col-span-2 md:col-span-3">
            <Input id="field-address_line_2" value={data.address_line_2} onChange={(e) => set('address_line_2', e.target.value)} invalid={!!errors.address_line_2} autoComplete="address-line2" />
          </Field>
          <Field id="city" label="City" required error={errors.city}>
            <Input id="field-city" value={data.city} onChange={(e) => set('city', e.target.value)} invalid={!!errors.city} autoComplete="address-level2" />
          </Field>
          <Field id="state" label="State" required error={errors.state} hint="2-letter">
            <Select id="field-state" value={data.state} onChange={(e) => set('state', e.target.value)} invalid={!!errors.state} autoComplete="address-level1">
              <option value="">Select…</option>
              {STATE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
          </Field>
          <Field id="zip_code" label="ZIP code" required error={errors.zip_code} hint="5 or 9 digits">
            <Input id="field-zip_code" value={data.zip_code} onChange={(e) => set('zip_code', e.target.value)} invalid={!!errors.zip_code} autoComplete="postal-code" />
          </Field>
        </div>
      </section>

      {/* Insurance (collapsed) */}
      <details className="rounded-lg border border-slate-200 bg-white p-5 group">
        <summary className="cursor-pointer text-sm font-semibold uppercase tracking-wide text-slate-500 list-none flex items-center justify-between">
          Insurance (optional)
          <span aria-hidden="true" className="text-slate-400 group-open:rotate-180 transition-transform">▾</span>
        </summary>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="insurance_provider" label="Provider" error={errors.insurance_provider}>
            <Input id="field-insurance_provider" value={data.insurance_provider} onChange={(e) => set('insurance_provider', e.target.value)} invalid={!!errors.insurance_provider} />
          </Field>
          <Field id="insurance_member_id" label="Member ID" error={errors.insurance_member_id}>
            <Input id="field-insurance_member_id" value={data.insurance_member_id} onChange={(e) => set('insurance_member_id', e.target.value)} invalid={!!errors.insurance_member_id} />
          </Field>
        </div>
      </details>

      {/* Emergency contact (collapsed) */}
      <details className="rounded-lg border border-slate-200 bg-white p-5 group">
        <summary className="cursor-pointer text-sm font-semibold uppercase tracking-wide text-slate-500 list-none flex items-center justify-between">
          Emergency contact (optional)
          <span aria-hidden="true" className="text-slate-400 group-open:rotate-180 transition-transform">▾</span>
        </summary>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="emergency_contact_name" label="Name" error={errors.emergency_contact_name}>
            <Input id="field-emergency_contact_name" value={data.emergency_contact_name} onChange={(e) => set('emergency_contact_name', e.target.value)} invalid={!!errors.emergency_contact_name} />
          </Field>
          <Field id="emergency_contact_phone" label="Phone" error={errors.emergency_contact_phone} hint="10 digits">
            <Input id="field-emergency_contact_phone" type="tel" inputMode="numeric" value={data.emergency_contact_phone} onChange={(e) => set('emergency_contact_phone', e.target.value.replace(/\D/g, '').slice(0, 10))} invalid={!!errors.emergency_contact_phone} />
          </Field>
        </div>
      </details>

      {/* Preferences */}
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">Preferences</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id="preferred_language" label="Preferred language" error={errors.preferred_language}>
            <Input id="field-preferred_language" value={data.preferred_language} onChange={(e) => set('preferred_language', e.target.value)} invalid={!!errors.preferred_language} />
          </Field>
        </div>
      </section>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="submit" disabled={busy} size="lg">
          {busy && <Spinner size={14} />}
          {busy ? 'Saving…' : (submitLabel || (mode === 'create' ? 'Create patient' : 'Save changes'))}
        </Button>
      </div>
    </form>
  );
}

function Field({ id, label, required, error, hint, children, className }) {
  const errId = `err-${id}`;
  return (
    <div className={className}>
      <Label htmlFor={`field-${id}`} required={required} hint={hint}>{label}</Label>
      <div className="mt-1.5">
        {/*
          Children are rendered as-is. Inputs/selects must set
          aria-describedby={`err-${id}`} via the `invalid`-style helpers
          on this project if we want screen readers to announce the
          error text. Today FieldError lives in a sibling with
          role="alert" so the error is announced when it appears.
        */}
        {children}
      </div>
      <FieldError id={errId} message={error} />
    </div>
  );
}
