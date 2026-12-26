import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { injectContactInfo } from './src/middleware/contactMiddleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Inject Live Contact Information for view templates
app.use(injectContactInfo);

// Fallback middleware for missing image assets -> default SVG placeholder
app.use('/assets/images', (req, res, next) => {
  const filePath = path.join(__dirname, 'public/assets/images', req.path);
  if (!fs.existsSync(filePath) && !req.path.endsWith('.svg')) {
    return res.sendFile(path.join(__dirname, 'public/assets/images/services/default-service.svg'));
  }
  next();
});

// Serve static assets from public/
app.use(express.static(path.join(__dirname, 'public')));

// Serve Lucide vendor UMD bundle statically
app.use('/vendor/lucide', express.static(path.join(__dirname, 'node_modules/lucide/dist/umd')));

// Set View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

import adminRoutes from './src/routes/adminRoutes.js';
import publicRoutes from './src/routes/publicRoutes.js';

// Health Endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Admin Routes
app.use('/admin', adminRoutes);

// Public Routes
app.use('/', publicRoutes);

// Start Server if called directly
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

export default app;
