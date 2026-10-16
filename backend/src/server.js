// Entry point: loads .env, connects to MongoDB, then starts the server.
import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/db.js';

const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing. Copy backend/.env.example to backend/.env');
  process.exit(1);
}

connectDatabase()
  .then(() => {
    app.listen(PORT, () => console.log(`EasyRent API running on http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error('Could not connect to MongoDB:', error.message);
    process.exit(1);
  });
