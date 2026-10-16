// Registration and login.
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { createToken } from '../middleware/auth.js';

// What we send back to the browser (never the password hash).
function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role };
}

// POST /api/auth/register
export async function register(req, res) {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim().toLowerCase();
  const password = req.body.password || '';

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required.' });
  }
  if (!email.includes('@')) {
    return res.status(400).json({ message: 'Please enter a valid email address.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters.' });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({ message: 'An account with this email already exists.' });
  }

  // bcrypt turns the password into a one-way hash. 10 = how much work hashing takes.
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });

  res.status(201).json({ token: createToken(user), user: publicUser(user) });
}

// POST /api/auth/login
export async function login(req, res) {
  const email = (req.body.email || '').trim().toLowerCase();
  const password = req.body.password || '';

  const user = await User.findOne({ email });
  // bcrypt.compare hashes the typed password and compares it with the stored hash.
  const passwordIsCorrect = user && (await bcrypt.compare(password, user.passwordHash));

  if (!passwordIsCorrect) {
    return res.status(401).json({ message: 'Wrong email or password.' });
  }

  res.json({ token: createToken(user), user: publicUser(user) });
}
