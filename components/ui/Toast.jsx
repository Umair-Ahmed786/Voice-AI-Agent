'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

const ToastContext = createContext(null);

let nextId = 1;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    setToasts((curr) => curr.filter((t) => t.id !== id));
    const handle = timers.current.get(id);
    if (handle) {
      clearTimeout(handle);
      timers.current.delete(id);
    }
  }, []);

  const push = useCallback((toast) => {
    const id = nextId++;
    const item = { id, kind: 'info', duration: 4000, ...toast };
    setToasts((curr) => [...curr, item]);
    if (item.duration > 0) {
      const handle = setTimeout(() => dismiss(id), item.duration);
      timers.current.set(id, handle);
    }
    return id;
  }, [dismiss]);

  useEffect(() => () => {
    timers.current.forEach((h) => clearTimeout(h));
    timers.current.clear();
  }, []);

  const value = {
    success: (message, opts = {}) => push({ kind: 'success', message, ...opts }),
    error:   (message, opts = {}) => push({ kind: 'error',   message, ...opts }),
    info:    (message, opts = {}) => push({ kind: 'info',    message, ...opts }),
    dismiss,
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 top-2 z-50 flex flex-col items-center gap-2 px-2 sm:items-end sm:right-2 sm:left-auto sm:top-2"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role={t.kind === 'error' ? 'alert' : 'status'}
            className={clsx(
              'pointer-events-auto w-full max-w-sm rounded-lg border px-4 py-3 shadow-lg',
              t.kind === 'success' && 'bg-white border-emerald-200 text-emerald-900',
              t.kind === 'error'   && 'bg-white border-rose-200 text-rose-900',
              t.kind === 'info'    && 'bg-white border-slate-200 text-slate-900'
            )}
          >
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className={clsx(
                  'mt-0.5 inline-block h-2 w-2 rounded-full',
                  t.kind === 'success' && 'bg-emerald-500',
                  t.kind === 'error'   && 'bg-rose-500',
                  t.kind === 'info'    && 'bg-slate-400'
                )}
              />
              <p className="flex-1 text-sm">{t.message}</p>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                className="-m-1 rounded p-1 text-slate-500 hover:text-slate-700"
                aria-label="Dismiss notification"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>');
  return ctx;
}
