// Login checks for protected routes.
// The browser sends: Authorization: Bearer <token>
import jwt from 'jsonwebtoken';

export function createToken(user) {
  return jwt.sign(
    { id: user._id.toString(), name: user.name, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Stops the request with 401 unless a valid token is sent.
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Please log in first.' });
  }

  try {
    // req.user = { id, name, role } is then available in every controller.
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: 'Your session has expired. Please log in again.' });
  }
}

// Use after requireAuth. Only admins can continue.
export function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Only an admin can do this.' });
  }
  next();
}
