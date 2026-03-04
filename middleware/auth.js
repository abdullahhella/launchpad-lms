const db = require('../database');

function loadUser(req, res, next) {
  if (req.session && req.session.userId) {
    const user = db.getUserById(req.session.userId);
    if (user) {
      req.user = user;
      res.locals.user = user;
      res.locals.lang = user.preferred_lang || 'en';
    } else {
      req.session.destroy(() => {});
      req.user = null;
      res.locals.user = null;
      res.locals.lang = 'en';
    }
  } else {
    req.user = null;
    res.locals.user = null;
    res.locals.lang = 'en';
  }
  next();
}

function requireLogin(req, res, next) {
  if (!req.user) return res.redirect('/login');
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user) return res.redirect('/login');
  if (req.user.role !== 'admin') return res.redirect('/dashboard');
  next();
}

module.exports = { loadUser, requireLogin, requireAdmin };
