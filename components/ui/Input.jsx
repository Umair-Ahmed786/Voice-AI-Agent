'use client';
import clsx from 'clsx';
import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { className, invalid, ...rest },
  ref
) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={clsx(
        'block w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm',
        'placeholder:text-slate-400',
        invalid
          ? 'border-rose-400 focus:border-rose-500'
          : 'border-slate-300 focus:border-brand-500',
        'disabled:bg-slate-50 disabled:text-slate-500',
        className
      )}
      {...rest}
    />
  );
});

export default Input;
