// Mirror of lib/validate.js — keep in sync if backend rules change.
// (We duplicate rather than import because lib/ is server-only and
// transitively pulls in @neondatabase/serverless.)
const VALID_SEX = ['Male', 'Female', 'Other', 'Decline to Answer'];
const VALID_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
];

const REQUIRED = [
  'first_name', 'last_name', 'date_of_birth', 'sex', 'phone_number',
  'address_line_1', 'city', 'state', 'zip_code',
];

export const SEX_OPTIONS = VALID_SEX;
export const STATE_OPTIONS = VALID_STATES;

export function validatePatient(data, { partial = false } = {}) {
  const errors = [];
  const d = data || {};

  if (!partial) {
    for (const field of REQUIRED) {
      if (!d[field]) errors.push(`${field} is required`);
    }
  }

  if (d.first_name && !/^[a-zA-Z'-]{1,50}$/.test(d.first_name)) errors.push('first_name invalid');
  if (d.last_name  && !/^[a-zA-Z'-]{1,50}$/.test(d.last_name))  errors.push('last_name invalid');

  if (d.date_of_birth) {
    const dob = new Date(d.date_of_birth);
    if (isNaN(dob.getTime())) errors.push('date_of_birth invalid format');
    else if (dob > new Date()) errors.push('date_of_birth cannot be in the future');
  }

  if (d.sex && !VALID_SEX.includes(d.sex)) errors.push('sex must be one of: ' + VALID_SEX.join(', '));
  if (d.phone_number && !/^\d{10}$/.test(d.phone_number)) errors.push('phone_number must be 10 digits');
  if (d.emergency_contact_phone && !/^\d{10}$/.test(d.emergency_contact_phone)) errors.push('emergency_contact_phone must be 10 digits');
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errors.push('email invalid');
  if (d.state && !VALID_STATES.includes(String(d.state).toUpperCase())) errors.push('state must be a valid 2-letter abbreviation');
  if (d.zip_code && !/^\d{5}(-\d{4})?$/.test(d.zip_code)) errors.push('zip_code invalid format');

  return errors;
}

// Returns a { field: message } map for inline rendering. Falls back to
// a generic "form" key for top-level errors that don't map to a field.
export function validatePatientFields(data, { partial = false } = {}) {
  const flat = validatePatient(data, { partial });
  const out = {};
  for (const msg of flat) {
    const colon = msg.indexOf(':');
    const space = msg.indexOf(' ');
    let field = null;
    if (colon > 0 && (space < 0 || colon < space)) {
      field = msg.slice(0, colon);
    } else if (space > 0) {
      const candidate = msg.slice(0, space);
      if (KNOWN_FIELDS.has(candidate)) field = candidate;
    }
    const rest = field ? msg.slice(colon + (colon > 0 ? 1 : 0)).trimStart() : msg;
    const key = field || 'form';
    if (!out[key]) out[key] = rest.replace(/^:\s*/, '');
  }
  return out;
}

// The server emits messages like "phone_number must be 10 digits" or
// "sex must be one of: ..." We split on the first space and accept
// the leading token if it names a known field.
const KNOWN_FIELDS = new Set([
  ...REQUIRED, 'email', 'address_line_2',
  'insurance_provider', 'insurance_member_id',
  'preferred_language', 'emergency_contact_name', 'emergency_contact_phone',
]);
