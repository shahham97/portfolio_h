import 'dotenv/config';
import { getDbPool } from '../api/db.js';

async function initDatabase() {
  const pool = getDbPool();
  const conn = await pool.getConnection();

  try {
    console.log('Connected to TiDB Cloud with SSL CA certificate.');

    // Disable FK checks while dropping any pre-existing tables
    await conn.query('SET FOREIGN_KEY_CHECKS = 0');

    const [tables] = await conn.query('SHOW TABLES');
    if (tables.length > 0) {
      const tableNames = tables.map((row) => Object.values(row)[0]);
      console.log('Existing tables found, dropping:', tableNames.join(', '));
      for (const table of tableNames) {
        await conn.query(`DROP TABLE IF EXISTS \`${table}\``);
      }
    } else {
      console.log('No pre-existing tables found in database.');
    }

    await conn.query('SET FOREIGN_KEY_CHECKS = 1');

    // Create fresh schema for Huda Saif's AI Portfolio
    await conn.query(`
      CREATE TABLE contact_messages (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(120) NOT NULL,
        email VARCHAR(180) NOT NULL,
        organization VARCHAR(140) NULL,
        subject VARCHAR(160) NOT NULL DEFAULT 'Portfolio Inquiry',
        message TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_contact_created_at (created_at),
        INDEX idx_contact_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    const [newTables] = await conn.query('SHOW TABLES');
    console.log('Database initialized successfully. Active tables:', newTables.map((r) => Object.values(r)[0]));
  } finally {
    conn.release();
    await pool.end();
  }
}

initDatabase().catch((err) => {
  console.error('Database initialization failed:', err);
  process.exit(1);
});
