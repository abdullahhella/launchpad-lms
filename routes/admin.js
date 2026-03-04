const express = require('express');
const db = require('../database');
const { requireAdmin } = require('../middleware/auth');
const curriculum = require('../data/curriculum');
const router = express.Router();

function t(obj, lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || '';
}

const TRACK_KEYS = ['english', 'immersion', 'digital', 'finance', 'thinking', 'freelance'];

router.get('/admin', requireAdmin, (req, res) => {
  const lang = req.user.preferred_lang || 'en';
  const trainees = db.getAllTrainees();
  res.render('admin/overview', {
    pageTitle: lang === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard',
    trainees, lang, t, T: curriculum.T
  });
});

router.get('/admin/trainee/:id', requireAdmin, (req, res) => {
  const lang = req.user.preferred_lang || 'en';
  const traineeId = parseInt(req.params.id);
  const trainee = db.getUserById(traineeId);
  if (!trainee || trainee.role !== 'trainee') return res.redirect('/admin');

  const summary = db.getProgressSummary(traineeId);
  const allProgress = db.getAllProgress(traineeId);
  const reflections = db.getRecentReflections(traineeId, 50);

  // Build week-by-week grid
  const weekGrid = [];
  for (let w = 1; w <= 24; w++) {
    const wp = db.getWeekProgress(traineeId, w);
    const weekData = curriculum.WEEKS.find(wk => wk.week === w);
    weekGrid.push({
      week: w,
      title: t(weekData ? weekData.title : {en: `Week ${w}`}, lang),
      tracks: TRACK_KEYS.map(key => ({
        key,
        label: t(curriculum.T.tracks[key], lang),
        done: wp[key] && wp[key].completed,
        reflection: wp[key] ? wp[key].reflection : null,
        completed_at: wp[key] ? wp[key].completed_at : null
      }))
    });
  }

  res.render('admin/trainee', {
    pageTitle: trainee.username,
    trainee, summary, weekGrid, reflections, lang, t, T: curriculum.T
  });
});

module.exports = router;
