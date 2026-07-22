import { pool } from '../config/database';
import { User } from '../types';

export const UserModel = {
  async findByEmail(email: string): Promise<User | null> {
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    const users = rows as User[];
    return users[0] ?? null;
  },
};