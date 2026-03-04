const express = require('express');
const db = require('../database');
const { requireLogin } = require('../middleware/auth');
const curriculum = require('../data/curriculum');
const router = express.Router();

function t(obj, lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || '';
}

// Convert basic markdown bold/italic to HTML, newlines to <br>
function md(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
}

const TRACK_KEYS = ['english', 'immersion', 'digital', 'finance', 'thinking', 'freelance'];

router.get('/dashboard', requireLogin, (req, res) => {
  const lang = req.user.preferred_lang || 'en';
  const summary = db.getProgressSummary(req.user.id);
  const recent = db.getRecentReflections(req.user.id, 5);
  const currentWeek = curriculum.WEEKS.find(w => w.week === summary.currentWeek);

  // Get progress for current week
  const weekProgress = db.getWeekProgress(req.user.id, summary.currentWeek);
  const weekTasks = TRACK_KEYS.map(key => ({
    name: key,
    label: t(curriculum.T.tracks[key], lang),
    done: weekProgress[key] && weekProgress[key].completed
  }));

  res.render('dashboard', {
    pageTitle: lang === 'ar' ? 'لوحة التحكم' : 'Dashboard',
    summary, recent, currentWeek, weekTasks, lang, t,
    T: curriculum.T, PHASE_TABLE: curriculum.PHASE_TABLE
  });
});

router.get('/week/:num', requireLogin, (req, res) => {
  const num = parseInt(req.params.num);
  if (num < 1 || num > 24 || isNaN(num)) return res.redirect('/dashboard');

  const lang = req.user.preferred_lang || 'en';
  const intensity = req.user.intensity || 'standard';
  const week = curriculum.WEEKS.find(w => w.week === num);
  if (!week) return res.redirect('/dashboard');

  const weekProgress = db.getWeekProgress(req.user.id, num);
  const phase = Math.floor((num - 1) / 4);
  const phaseLabel = t(curriculum.T.phases, lang) ? curriculum.T.phases[lang][phase] : `Month ${phase + 1}`;

  const tracks = TRACK_KEYS.map(key => {
    const trackData = week.tracks[key];
    const content = md(t(trackData, lang));
    const trackIntensity = trackData ? (trackData.intensity || 'standard') : 'standard';
    const progress = weekProgress[key] || { completed: false, reflection: '', completed_at: null };

    // Determine if visible based on intensity
    const intensityOrder = { light: 0, standard: 1, intensive: 2 };
    const visible = intensityOrder[trackIntensity] <= intensityOrder[intensity];

    return {
      key, content, progress, visible, trackIntensity,
      label: t(curriculum.T.tracks[key], lang)
    };
  });

  // Get sidebar data
  const sidebarWeeks = curriculum.WEEKS.map(w => {
    const wp = db.getWeekProgress(req.user.id, w.week);
    const done = TRACK_KEYS.filter(k => wp[k] && wp[k].completed).length;
    return { week: w.week, title: t(w.title, lang), done, total: 6 };
  });

  res.render('week', {
    pageTitle: `${lang === 'ar' ? 'الأسبوع' : 'Week'} ${num}`,
    week, tracks, num, phaseLabel, sidebarWeeks, lang, t,
    T: curriculum.T, prevWeek: num > 1 ? num - 1 : null, nextWeek: num < 24 ? num + 1 : null
  });
});

// API: Save progress
router.post('/api/progress', requireLogin, express.json(), (req, res) => {
  const { week_number, track_name, reflection } = req.body;
  if (!week_number || !track_name || !reflection) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  if (reflection.trim().length < 10) {
    return res.status(400).json({ error: 'Reflection must be at least 10 characters' });
  }
  const wn = parseInt(week_number);
  if (wn < 1 || wn > 24) return res.status(400).json({ error: 'Invalid week number' });
  if (!TRACK_KEYS.includes(track_name)) return res.status(400).json({ error: 'Invalid track' });

  const result = db.saveProgress(req.user.id, wn, track_name, reflection.trim());
  res.json({ success: true, completed_at: result.completed_at });
});

// API: Delete progress (uncheck)
router.post('/api/progress/delete', requireLogin, express.json(), (req, res) => {
  const { week_number, track_name } = req.body;
  if (!week_number || !track_name) return res.status(400).json({ error: 'Missing fields' });
  db.deleteProgress(req.user.id, parseInt(week_number), track_name);
  res.json({ success: true });
});

// API: Update settings
router.post('/api/settings', requireLogin, express.json(), (req, res) => {
  const { intensity, lang } = req.body;
  const validIntensity = ['light', 'standard', 'intensive'];
  const validLang = ['en', 'ar'];
  const newIntensity = validIntensity.includes(intensity) ? intensity : req.user.intensity;
  const newLang = validLang.includes(lang) ? lang : req.user.preferred_lang;
  db.updateUserSettings(req.user.id, newIntensity, newLang);
  res.json({ success: true, intensity: newIntensity, lang: newLang });
});

// Resources page
router.get('/resources', requireLogin, (req, res) => {
  const lang = req.user.preferred_lang || 'en';
  res.render('resources', {
    pageTitle: lang === 'ar' ? 'دليل الموارد' : 'Resources',
    lang, t, T: curriculum.T, RES: curriculum.RES
  });
});

module.exports = router;
