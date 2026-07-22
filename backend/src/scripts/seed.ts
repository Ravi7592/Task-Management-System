import bcrypt from 'bcrypt';
import { pool } from '../config/database';

async function seed() {
  const hash = await bcrypt.hash('123456', 10);
  await pool.query(
    `INSERT INTO users (name, email, password) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE password = VALUES(password)`,
    ['Admin User', 'admin@test.com', hash]
  );
  console.log('Seeded admin@test.com / 123456');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});