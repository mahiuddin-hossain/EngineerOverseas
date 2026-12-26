import pg from 'pg';

const { Pool } = pg;

// Check if running on Windows while configured for Linux Unix Socket
const isWindowsSocketMismatch = process.platform === 'win32' && process.env.DB_HOST && process.env.DB_HOST.startsWith('/');

const pool = new Pool({
  host: process.env.DB_HOST || '/run/postgresql',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
  database: process.env.DB_NAME || 'hcp261317_engineeroverseas',
  user: process.env.DB_USER || 'hcp261317_engineeroverseas',
  password: process.env.DB_PASSWORD || '',
  ssl: process.env.DB_SSL === 'true' || process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 500,
});

export const query = (text, params) => {
  if (isWindowsSocketMismatch) {
    return Promise.reject(new Error('Unix socket /run/postgresql is not available on Windows development host. Falling back instantly.'));
  }
  return pool.query(text, params);
};

export default pool;
