import sql from '../../../../lib/db';
import { validatePatient } from '../../../../lib/validate';

function envelope(data, error = null, status = 200) {
  return Response.json({ data, error }, { status: error ? error.status : status });
}

// GET /api/patients/:id
export async function GET(req, { params }) {
  try {
    const rows = await sql`SELECT * FROM patients WHERE patient_id = ${params.id} AND deleted_at IS NULL`;
    if (!rows.length) return envelope(null, { status: 404, message: 'Patient not found' });
    return envelope(rows[0]);
  } catch (err) {
    console.error('GET /patients/:id failed:', err);
    return envelope(null, { status: 500, message: 'Database error' });
  }
}

// PUT /api/patients/:id  (partial updates allowed)
export async function PUT(req, { params }) {
  let body;
  try {
    body = await req.json();
  } catch {
    return envelope(null, { status: 400, message: 'Invalid JSON body' });
  }

  const errors = validatePatient(body, { partial: true });
  if (errors.length) return envelope(null, { status: 422, message: errors.join('; ') });

  const fields = Object.keys(body);
  if (!fields.length) return envelope(null, { status: 400, message: 'No fields provided' });

  try {
    const existing = await sql`SELECT * FROM patients WHERE patient_id = ${params.id} AND deleted_at IS NULL`;
    if (!existing.length) return envelope(null, { status: 404, message: 'Patient not found' });

    // Merge existing + incoming, then write all columns back (simple, safe partial-update approach)
    const merged = { ...existing[0], ...body };
    const rows = await sql`
      UPDATE patients SET
        first_name = ${merged.first_name},
        last_name = ${merged.last_name},
        date_of_birth = ${merged.date_of_birth},
        sex = ${merged.sex},
        phone_number = ${merged.phone_number},
        email = ${merged.email},
        address_line_1 = ${merged.address_line_1},
        address_line_2 = ${merged.address_line_2},
        city = ${merged.city},
        state = ${merged.state.toUpperCase()},
        zip_code = ${merged.zip_code},
        insurance_provider = ${merged.insurance_provider},
        insurance_member_id = ${merged.insurance_member_id},
        preferred_language = ${merged.preferred_language},
        emergency_contact_name = ${merged.emergency_contact_name},
        emergency_contact_phone = ${merged.emergency_contact_phone},
        updated_at = NOW()
      WHERE patient_id = ${params.id}
      RETURNING *
    `;
    console.log('Patient updated:', JSON.stringify(rows[0]));
    return envelope(rows[0]);
  } catch (err) {
    console.error('PUT /patients/:id failed:', err);
    return envelope(null, { status: 500, message: 'Database write failed' });
  }
}

// DELETE /api/patients/:id (soft delete)
export async function DELETE(req, { params }) {
  try {
    const rows = await sql`
      UPDATE patients SET deleted_at = NOW()
      WHERE patient_id = ${params.id} AND deleted_at IS NULL
      RETURNING *
    `;
    if (!rows.length) return envelope(null, { status: 404, message: 'Patient not found' });
    return envelope(rows[0]);
  } catch (err) {
    console.error('DELETE /patients/:id failed:', err);
    return envelope(null, { status: 500, message: 'Database error' });
  }
}
