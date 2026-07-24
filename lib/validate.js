const VALID_SEX = ['Male', 'Female', 'Other', 'Decline to Answer'];
const VALID_STATES = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC'];

export function validatePatient(data, { partial = false } = {}) {
  const errors = [];
  const required = ['first_name', 'last_name', 'date_of_birth', 'sex', 'phone_number', 'address_line_1', 'city', 'state', 'zip_code'];

  if (!partial) {
    for (const field of required) {
      if (!data[field]) errors.push(`${field} is required`);
    }
  }

  if (data.first_name && !/^[a-zA-Z'-]{1,50}$/.test(data.first_name)) errors.push('first_name invalid');
  if (data.last_name && !/^[a-zA-Z'-]{1,50}$/.test(data.last_name)) errors.push('last_name invalid');

  if (data.date_of_birth) {
    const dob = new Date(data.date_of_birth);
    if (isNaN(dob.getTime())) errors.push('date_of_birth invalid format');
    else if (dob > new Date()) errors.push('date_of_birth cannot be in the future');
  }

  if (data.sex && !VALID_SEX.includes(data.sex)) errors.push('sex must be one of: ' + VALID_SEX.join(', '));
  if (data.phone_number && !/^\d{10}$/.test(data.phone_number)) errors.push('phone_number must be 10 digits');
  if (data.emergency_contact_phone && !/^\d{10}$/.test(data.emergency_contact_phone)) errors.push('emergency_contact_phone must be 10 digits');
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('email invalid');
  if (data.state && !VALID_STATES.includes(data.state.toUpperCase())) errors.push('state must be a valid 2-letter abbreviation');
  if (data.zip_code && !/^\d{5}(-\d{4})?$/.test(data.zip_code)) errors.push('zip_code invalid format');

  return errors;
}
