
require('dotenv').config();

const fs = require('node:fs');
const path = require('node:path');
const express = require('express');

const {
  publicRouter: jobPostsRouter
} = require('./routes/jobPostsRoutes');

const {
  jobsDb,
  initializeJobsDatabase
} = require('./config/jobsDatabase');

const {
  synchronizeJobs,
  startJobSourceWatcher,
  stopJobSourceWatcher
} = require('./services/autoJobSyncService');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const contactRoutes = require('./routes/contactRoutes');
const jobRoutes = require('./routes/jobRoutes');
const adminRoutes = require('./routes/adminRoutes');
const {
  sessionStore,
  sessionMiddleware
} = require('./config/session');

const {
  db,
  initializeDatabase
} = require('./config/database');

const {
  startRetentionCleanup,
  stopRetentionCleanup
} = require('./services/retentionService');

const app = express();

const PORT = Number(process.env.PORT || 5000);
const HOST = process.env.HOST || '127.0.0.1';
const frontendDist = path.resolve(
  process.env.FRONTEND_DIST ||
  path.join(__dirname, '../frontend/dist')
);
const frontendIndex = path.join(frontendDist, 'index.html');
const serveFrontend = fs.existsSync(frontendIndex);

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

const allowedOrigins = (
  process.env.FRONTEND_ORIGINS || ''
)
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

// Security middleware
app.disable('x-powered-by');
app.use(helmet());

app.use(cors({
  credentials: true,
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    const error = new Error('Origin not allowed');
    error.status = 403;
    callback(error);
  }
}));

app.use(express.json({ limit: '32kb' }));

// API rate limiting
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.'
  }
}));

// Prevent caching of API responses
app.use('/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'SBA backend is running.'
  });
});

// Job application API
app.use('/api/jobs/apply', jobRoutes);
app.use('/api/jobs', jobPostsRouter);

// Contact enquiry API
app.use('/api/contact', contactRoutes);

// Administrator session middleware and routes
app.use('/api/admin', sessionMiddleware);
app.use('/api/admin', adminRoutes);

if (serveFrontend) {
  app.use(express.static(frontendDist, {
    index: false,
    fallthrough: true
  }));

  app.use((req, res, next) => {
    if (
      (req.method !== 'GET' && req.method !== 'HEAD') ||
      req.path.startsWith('/api')
    ) {
      return next();
    }

    res.sendFile(frontendIndex);
  });
}

// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found.'
  });
});

// Central error handler
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const status = [400, 403, 413].includes(err.status)
    ? err.status
    : 500;

  if (status === 500) {
    console.error('Backend request failed.');
  }

  res.status(status).json({
    success: false,
    message: status === 500
      ? 'An internal server error occurred.'
      : 'Request rejected.'
  });
});

async function startServer() {
  await initializeDatabase();
  await initializeJobsDatabase();
  await synchronizeJobs();
  await sessionStore.initialize();
  await startRetentionCleanup();

  console.log('SQLite3 admin session store initialized.');

  const server = app.listen(PORT, HOST, () => {
    console.log(`SBA backend running at http://${HOST}:${PORT}`);

    if (process.env.NODE_ENV !== 'production') {
      try {
        startJobSourceWatcher();
      } catch (error) {
        console.error(
          'Unable to start job source watcher:',
          error.message
        );
      }
    }
  });

  server.on('error', () => {
    console.error('Backend server failed to start.');
    void closeResources(1);
  });

  function shutdown() {
    stopRetentionCleanup();

    server.close(() => {
      void closeResources(0);
    });
  }

  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

async function closeResources(exitCode) {
  stopRetentionCleanup();
  await stopJobSourceWatcher();

  function close(connection) {
    return new Promise(resolve => {
      connection.close(error => {
        if (error) {
          console.error('Database shutdown failed.');
          exitCode = 1;
        }
        resolve();
      });
    });
  }

  await Promise.all([
    close(db),
    close(jobsDb)
  ]);

  process.exit(exitCode);
}

startServer().catch(error => {
  console.error(
    'Backend initialization failed:',
    error.message
  );

  void closeResources(1);
});
