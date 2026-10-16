// Builds the Express app: middleware, API routes, error handling,
// and (in production) serving the built React website.
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/authRoutes.js';
import itemRoutes from './routes/itemRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import rentalRoutes from './routes/rentalRoutes.js';

const app = express();

app.use(cors());
app.use(express.json()); // lets us read JSON bodies as req.body

// REST API routes
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/rentals', rentalRoutes);

// Unknown API address
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API route not found.' });
});

// In Docker the React build is copied into backend/public, so one server serves everything.
const currentFolder = path.dirname(fileURLToPath(import.meta.url));
const publicFolder = path.join(currentFolder, '..', 'public');
if (fs.existsSync(publicFolder)) {
  app.use(express.static(publicFolder));
  // React Router handles pages like /items/123, so always send index.html.
  app.get('*', (req, res) => res.sendFile(path.join(publicFolder, 'index.html')));
}

// Error handler: any error thrown in a controller ends up here.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.name === 'CastError') {
    return res.status(404).json({ message: 'Not found (invalid id).' });
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

export default app;
