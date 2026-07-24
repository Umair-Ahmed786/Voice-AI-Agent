'use client';
import clsx from 'clsx';

export default function Label({ htmlFor, required, children, className, hint }) {
  return (
    <label htmlFor={htmlFor} className={clsx('block', className)}>
      <span className="text-sm font-medium text-slate-700">
        {children}
        {required && <span className="ml-0.5 text-rose-600" aria-hidden="true">*</span>}
      </span>
      {hint && <span className="block text-xs text-slate-500 mt-0.5">{hint}</span>}
    </label>
  );
}
