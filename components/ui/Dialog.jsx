'use client';
import { useEffect, useRef } from 'react';
import Button from './Button';

// Thin wrapper around the native <dialog> element. showModal() gives
// us a focus trap, Esc-to-close, the top layer, and aria-modal for
// free — no Radix required.
export default function Dialog({
  open,
  onClose,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  confirmVariant = 'primary',
  busy = false,
  children,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
    } else if (!open && el.open) {
      el.close();
    }
  }, [open]);

  // Esc fires a "cancel" event on the dialog; treat it as a close.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = (e) => {
      e.preventDefault();
      onClose?.();
    };
    el.addEventListener('cancel', handler);
    el.addEventListener('close', handler);
    return () => {
      el.removeEventListener('cancel', handler);
      el.removeEventListener('close', handler);
    };
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      aria-describedby={description ? 'dialog-desc' : undefined}
      className="rounded-lg p-0 w-full max-w-md shadow-xl backdrop:bg-slate-900/40"
    >
      <div className="bg-white rounded-lg p-6">
        <h2 id="dialog-title" className="text-lg font-semibold text-slate-900">
          {title}
        </h2>
        {description && (
          <p id="dialog-desc" className="mt-2 text-sm text-slate-600">
            {description}
          </p>
        )}
        {children && <div className="mt-4 text-sm text-slate-700">{children}</div>}
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose} disabled={busy}>
            {cancelLabel}
          </Button>
          <Button
            variant={confirmVariant}
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? 'Working…' : confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
