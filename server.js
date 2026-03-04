const express = require('express');
const session = require('express-session');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Trust proxy for Railway (HTTPS behind proxy)
if (process.env.RAILWAY_ENVIRONMENT) {
  app.set('trust proxy', 1);
}

// Session
app.use(session({
  secret: process.env.SESSION_SECRET || 'launchpad-lms-dev-secret-2026',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: !!process.env.RAILWAY_ENVIRONMENT,
    sameSite: process.env.RAILWAY_ENVIRONMENT ? 'lax' : 'strict'
  }
}));

// Load user on every request
const { loadUser } = require('./middleware/auth');
app.use(loadUser);

// Routes
app.use('/', require('./routes/auth'));
app.use('/', require('./routes/curriculum'));
app.use('/', require('./routes/admin'));

// Root redirect
app.get('/', (req, res) => {
  if (req.user) {
    return req.user.role === 'admin' ? res.redirect('/admin') : res.redirect('/dashboard');
  }
  res.redirect('/login');
});

// 404
app.use((req, res) => {
  res.status(404).render('error', { pageTitle: 'Not Found', message: 'Page not found', lang: res.locals.lang || 'en' });
});

// Start
async function start() {
  await db.initialize();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n  Launchpad LMS running on port ${PORT}\n`);
    if (!process.env.RAILWAY_ENVIRONMENT) {
      console.log(`  Local: http://localhost:${PORT}`);
      console.log(`  Admin login: admin / admin123\n`);
    }
  });
}

start().catch(err => { console.error('Failed to start:', err); process.exit(1); });
