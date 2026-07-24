import sql from '../../../lib/db';
import { validatePatient } from '../../../lib/validate';

function envelope(data, error = null) {
  return Response.json({ data, error }, { status: error ? error.status : 200 });
}

// GET /api/patients?last_name=&date_of_birth=&phone_number=
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const last_name = searchParams.get('last_name');
  const date_of_birth = searchParams.get('date_of_birth');
  const phone_number = searchParams.get('phone_number');

  try {
    const rows = await sql`
      SELECT * FROM patients
      WHERE deleted_at IS NULL
        AND (${last_name}::text IS NULL OR last_name ILIKE ${last_name})
        AND (${date_of_birth}::text IS NULL OR date_of_birth = ${date_of_birth}::date)
        AND (${phone_number}::text IS NULL OR phone_number = ${phone_number})
      ORDER BY created_at DESC
    `;
    return envelope(rows);
  } catch (err) {
    console.error('GET /patients failed:', err);
    return envelope(null, { status: 500, message: 'Database error' });
  }
}

// POST /api/patients
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return envelope(null, { status: 400, message: 'Invalid JSON body' });
  }

  const errors = validatePatient(body);
  if (errors.length) {
    return envelope(null, { status: 422, message: errors.join('; ') });
  }

  try {
    const rows = await sql`
      INSERT INTO patients (
        first_name, last_name, date_of_birth, sex, phone_number, email,
        address_line_1, address_line_2, city, state, zip_code,
        insurance_provider, insurance_member_id, preferred_language,
        emergency_contact_name, emergency_contact_phone
      ) VALUES (
        ${body.first_name}, ${body.last_name}, ${body.date_of_birth}, ${body.sex},
        ${body.phone_number}, ${body.email || null},
        ${body.address_line_1}, ${body.address_line_2 || null}, ${body.city},
        ${body.state.toUpperCase()}, ${body.zip_code},
        ${body.insurance_provider || null}, ${body.insurance_member_id || null},
        ${body.preferred_language || 'English'},
        ${body.emergency_contact_name || null}, ${body.emergency_contact_phone || null}
      )
      RETURNING *
    `;
    // Log the collected payload (observability requirement)
    console.log('Patient created:', JSON.stringify(rows[0]));
    return Response.json({ data: rows[0], error: null }, { status: 201 });
  } catch (err) {
    console.error('POST /patients failed:', err);
    return envelope(null, { status: 500, message: 'Database write failed' });
  }
}
