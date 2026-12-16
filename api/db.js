import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let pool;

function resolveCaCert() {
  const candidates = [
    path.resolve(process.cwd(), 'isrgrootx1.pem'),
    path.resolve(__dirname, '..', 'isrgrootx1.pem'),
  ];
  for (const certPath of candidates) {
    if (fs.existsSync(certPath)) {
      return fs.readFileSync(certPath, 'utf8');
    }
  }
  throw new Error('CA certificate isrgrootx1.pem not found in project root.');
}

export function getDbPool() {
  if (pool) return pool;

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is not configured.');
  }

  const parsed = new URL(databaseUrl);
  const ca = resolveCaCert();

  pool = mysql.createPool({
    host: parsed.hostname,
    port: Number(parsed.port || 4000),
    user: decodeURIComponent(parsed.username),
    password: decodeURIComponent(parsed.password),
    database: parsed.pathname.replace(/^\//, '') || 'test',
    ssl: {
      ca,
      minVersion: 'TLSv1.2',
      rejectUnauthorized: true,
    },
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
    connectTimeout: 10000,
  });

  return pool;
}
