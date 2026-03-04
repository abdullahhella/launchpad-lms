const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../database');
const router = express.Router();

router.get('/login', (req, res) => {
  if (req.user) return res.redirect('/dashboard');
  res.render('login', { error: null, pageTitle: 'Login' });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.render('login', { error: 'Please fill in all fields.', pageTitle: 'Login' });
  }
  const user = db.getUser(username.trim());
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.render('login', { error: 'Invalid username or password.', pageTitle: 'Login' });
  }
  req.session.userId = user.id;
  req.session.save(() => {
    if (user.role === 'admin') return res.redirect('/admin');
    res.redirect('/dashboard');
  });
});

router.get('/signup', (req, res) => {
  if (req.user) return res.redirect('/dashboard');
  res.render('signup', { error: null, pageTitle: 'Sign Up' });
});

router.post('/signup', (req, res) => {
  const { username, email, password, password_confirm, intensity, lang } = req.body;

  if (!username || !email || !password || !password_confirm) {
    return res.render('signup', { error: 'Please fill in all fields.', pageTitle: 'Sign Up' });
  }
  if (username.trim().length < 3) {
    return res.render('signup', { error: 'Username must be at least 3 characters.', pageTitle: 'Sign Up' });
  }
  if (password.length < 6) {
    return res.render('signup', { error: 'Password must be at least 6 characters.', pageTitle: 'Sign Up' });
  }
  if (password !== password_confirm) {
    return res.render('signup', { error: 'Passwords do not match.', pageTitle: 'Sign Up' });
  }
  if (db.getUser(username.trim())) {
    return res.render('signup', { error: 'Username already taken.', pageTitle: 'Sign Up' });
  }
  if (db.getUserByEmail(email.trim())) {
    return res.render('signup', { error: 'Email already registered.', pageTitle: 'Sign Up' });
  }

  const hash = bcrypt.hashSync(password, 10);
  const user = db.createUser(username.trim(), email.trim(), hash, 'trainee', intensity || 'standard', lang || 'en');

  req.session.userId = user.id;
  req.session.save(() => res.redirect('/dashboard'));
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});

module.exports = router;
