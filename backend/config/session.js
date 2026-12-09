
const session = require('express-session');
const SQLiteSessionStore = require('../services/sessionStore');

const isProduction = process.env.NODE_ENV === 'production';
const SESSION_DURATION = 30 * 60 * 1000;

const secret = process.env.SESSION_SECRET;

if (!secret || secret.length < 64) {
  throw new Error('A secure session secret is required.');
}

const sessionStore = new SQLiteSessionStore();

const sessionMiddleware = session({
  name: 'sba.admin.sid',

  secret,

  store: sessionStore,

  resave: false,

  saveUninitialized: false,

  rolling: true,

  cookie: {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'strict',
    maxAge: SESSION_DURATION,
    path: '/api/admin'
  }
});

module.exports = {
  sessionStore,
  sessionMiddleware
};
