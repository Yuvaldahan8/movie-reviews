import type { Request, Response } from 'express';
import { registerUser } from '../services/authService.js';

export async function register(req: Request, res: Response) {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ message: 'Email and password are required' });
    return;
  }
  const user = await registerUser(email, password);
    if (!user) {    
        res.status(409).json({ message: 'User with this email already exists' });
        return;
    }
  res.status(201).json({ _id: user._id, email: user.email });
}