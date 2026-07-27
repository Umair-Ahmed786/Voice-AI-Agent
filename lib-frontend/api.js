import { request } from './http';

export function listPatients(params = {}, signal) {
  const qs = new URLSearchParams();
  if (params.last_name)     qs.set('last_name', params.last_name);
  if (params.date_of_birth) qs.set('date_of_birth', params.date_of_birth);
  if (params.phone_number)  qs.set('phone_number', params.phone_number);
  const q = qs.toString();
  return request(`/api/patients${q ? `?${q}` : ''}`, { signal });
}

export const getPatient    = (id, signal) => request(`/api/patients/${id}`, { signal });
export const createPatient = (data)       => request('/api/patients',       { method: 'POST', body: data });
export const updatePatient = (id, data)   => request(`/api/patients/${id}`, { method: 'PUT',  body: data });
export const deletePatient = (id)         => request(`/api/patients/${id}`, { method: 'DELETE' });
