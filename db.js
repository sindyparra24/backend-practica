import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'usuarios_db',
  password: '213517', 
  port: 5432
});

export async function query(text, params) {
  const result = await pool.query(text, params);
  return result;
}
