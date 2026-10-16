// Users collection: used only for registration and login.
// (It does NOT count toward the three required collections.)
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  // We only ever store the bcrypt hash, never the plain-text password.
  passwordHash: { type: String, required: true },
  // "admin" users can manage categories. Everyone else is a normal "user".
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('User', userSchema);
