// Postgres DATE values come back from the API as ISO timestamps
// (e.g. "1985-03-19T19:00:00.000Z"). The underlying date is correct
// but constructing a Date shifts it across the user's timezone. We
// take the leading 10 chars to get the YYYY-MM-DD string as stored.
export function formatDob(value) {
  if (!value) return '—';
  return String(value).slice(0, 10);
}

export function formatPhone(value) {
  if (!value) return '—';
  const d = String(value).replace(/\D/g, '');
  if (d.length !== 10) return value;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function formatDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (isNaN(d.getTime())) return String(value);
  return d.toLocaleString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit',
  });
}

export function emptyToNull(value) {
  if (value === '' || value === undefined || value === null) return null;
  return value;
}
