// Connects Mongoose to MongoDB using the MONGO_URI environment variable.
import mongoose from 'mongoose';

export async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is missing. Copy backend/.env.example to backend/.env');
  }

  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');
}
