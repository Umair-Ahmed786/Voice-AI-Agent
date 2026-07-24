CREATE TABLE IF NOT EXISTS patients (
  patient_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  date_of_birth DATE NOT NULL,
  sex VARCHAR(20) NOT NULL CHECK (sex IN ('Male','Female','Other','Decline to Answer')),
  phone_number VARCHAR(10) NOT NULL,
  email VARCHAR(255),
  address_line_1 VARCHAR(255) NOT NULL,
  address_line_2 VARCHAR(255),
  city VARCHAR(100) NOT NULL,
  state CHAR(2) NOT NULL,
  zip_code VARCHAR(10) NOT NULL,
  insurance_provider VARCHAR(255),
  insurance_member_id VARCHAR(100),
  preferred_language VARCHAR(50) DEFAULT 'English',
  emergency_contact_name VARCHAR(100),
  emergency_contact_phone VARCHAR(10),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP
);

-- Speeds up duplicate-caller lookup by phone number
CREATE INDEX IF NOT EXISTS idx_patients_phone ON patients(phone_number);

-- Seed data for demo
INSERT INTO patients (first_name, last_name, date_of_birth, sex, phone_number, address_line_1, city, state, zip_code)
VALUES ('Jane', 'Doe', '1990-05-14', 'Female', '5551234567', '123 Main St', 'Austin', 'TX', '73301')
ON CONFLICT DO NOTHING;
