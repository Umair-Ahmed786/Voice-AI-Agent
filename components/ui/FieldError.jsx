'use client';

export default function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-rose-600" role="alert">
      {message}
    </p>
  );
}
