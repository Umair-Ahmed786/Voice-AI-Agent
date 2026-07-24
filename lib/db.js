import { neon } from '@neondatabase/serverless';

// Reuses the same connection across serverless invocations
const sql = neon(process.env.DATABASE_URL);

export default sql;
