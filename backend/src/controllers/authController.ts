import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { UserModel } from '../models/userModel';
import { signToken } from '../utils/jwt';
import { ApiError } from '../utils/ApiError';

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  const user = await UserModel.findByEmail(email);
  if (!user) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const token = signToken({ userId: user.id, email: user.email });

  res.json({
    success: true,
    data: {
      token,
      user: { id: user.id, name: user.name, email: user.email },
    },
  });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  // Stateless JWT: logout is handled client-side by discarding the token.
  // Endpoint kept for a consistent API surface and future token-blacklisting if needed.
  res.json({ success: true, message: 'Logged out successfully' });
}