const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3001;

// Import middleware
const corsMiddleware = require('./middleware/cors');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const apiRoutes = require('./routes/index');

// Middleware
app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes - all routes are prefixed with /api
app.use('/api', apiRoutes);

// Serve static files from the React app build directory
app.use(express.static(path.join(__dirname, 'public')));

// Error handling middleware (must be last)
app.use(errorHandler);

// Catch all handler: send back React's index.html file for any non-API routes
app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'public', 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.status(404).send('Frontend build not found. Please run: npm run build');
    }
  });
});

const server = app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`📱 Frontend build served from: ${path.join(__dirname, 'public')}`);
  console.log(`🌐 Access your app at: http://localhost:${port}`);
  console.log(`📁 Backend structure: routes/ controllers/ middleware/ models/`);
});

server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;
