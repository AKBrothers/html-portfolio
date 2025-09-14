import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/User';

const TOKEN_TTL = '7d';

function createJwt(payload: object): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET not set');
  }
  return jwt.sign(payload, secret, { expiresIn: TOKEN_TTL });
}

export async function handleSignup(req: Request, res: Response) {
  try {
    const { email, password, name } = req.body as { email: string; password: string; name?: string };
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, passwordHash, name });
    const token = createJwt({ userId: user._id });
    return res.status(201).json({ token, user: { id: user._id, email: user.email, name: user.name } });
  } catch (error) {
    return res.status(500).json({ message: 'Signup failed', error: (error as Error).message });
  }
}

export async function handleLogin(req: Request, res: Response) {
  try {
    const { email, password } = req.body as { email: string; password: string };
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const user = await User.findOne({ email });
    if (!user || !user.passwordHash) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = createJwt({ userId: user._id });
    return res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed', error: (error as Error).message });
  }
}

export async function handleGoogleOAuth(req: Request, res: Response) {
  try {
    const { credential } = req.body as { credential: string };
    if (!credential) {
      return res.status(400).json({ message: 'Missing Google credential' });
    }
    const clientId = process.env.GOOGLE_CLIENT_ID;
    if (!clientId) {
      return res.status(500).json({ message: 'GOOGLE_CLIENT_ID not configured' });
    }
    const client = new OAuth2Client(clientId);
    const ticket = await client.verifyIdToken({ idToken: credential, audience: clientId });
    const payload = ticket.getPayload();
    if (!payload?.email) {
      return res.status(401).json({ message: 'Invalid Google token' });
    }
    const email = payload.email;
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ email, name: payload.name, googleId: payload.sub });
    }
    const token = createJwt({ userId: user._id });
    return res.json({ token, user: { id: user._id, email: user.email, name: user.name } });
  } catch (error) {
    return res.status(500).json({ message: 'Google OAuth failed', error: (error as Error).message });
  }
}

