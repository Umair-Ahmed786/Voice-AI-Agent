'use client';
import clsx from 'clsx';

export default function ErrorBanner({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div
      role="alert"
      className={clsx(
        'rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900'
      )}
    >
      <p className="font-semibold">{title}</p>
      {message && <p className="mt-1 text-rose-800">{message}</p>}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 inline-flex items-center rounded-md border border-rose-300 bg-white px-3 py-1.5 text-sm font-medium text-rose-800 hover:bg-rose-100"
        >
          Try again
        </button>
      )}
    </div>
  );
}
