'use client';
import clsx from 'clsx';

const variants = {
  primary:   'bg-brand-700 hover:bg-brand-800 text-white shadow-sm',
  secondary: 'bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 shadow-sm',
  danger:    'bg-rose-600 hover:bg-rose-700 text-white shadow-sm',
  ghost:     'bg-transparent hover:bg-slate-100 text-slate-700',
  link:      'bg-transparent text-brand-700 hover:text-brand-800 underline-offset-2 hover:underline px-1',
};

const sizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-base',
};

export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  className,
  type,
  disabled,
  children,
  ...rest
}) {
  return (
    <Tag
      type={Tag === 'button' ? (type || 'button') : type}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
