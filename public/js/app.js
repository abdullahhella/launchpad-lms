// Task completion flow
function openReflection(btn) {
  const card = btn.closest('.track-card');
  const form = card.querySelector('.track-form');
  btn.style.display = 'none';
  form.style.display = 'block';
  form.querySelector('textarea').focus();
}

function closeReflection(btn) {
  const card = btn.closest('.track-card');
  const form = card.querySelector('.track-form');
  const markBtn = card.querySelector('.btn-mark');
  form.style.display = 'none';
  if (markBtn) markBtn.style.display = '';
}

async function saveProgress(btn) {
  const card = btn.closest('.track-card');
  const week = card.dataset.week;
  const track = card.dataset.track;
  const textarea = card.querySelector('.reflection-input');
  const errorDiv = card.querySelector('.form-error');
  const reflection = textarea.value.trim();

  if (reflection.length < 10) {
    errorDiv.textContent = 'Please write at least 10 characters.';
    errorDiv.style.display = 'block';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Saving...';
  errorDiv.style.display = 'none';

  try {
    const res = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ week_number: parseInt(week), track_name: track, reflection })
    });
    const data = await res.json();
    if (data.success) {
      location.reload();
    } else {
      errorDiv.textContent = data.error || 'Failed to save.';
      errorDiv.style.display = 'block';
      btn.disabled = false;
      btn.textContent = 'Save';
    }
  } catch (e) {
    errorDiv.textContent = 'Network error. Please try again.';
    errorDiv.style.display = 'block';
    btn.disabled = false;
    btn.textContent = 'Save';
  }
}

// Language toggle
document.addEventListener('DOMContentLoaded', () => {
  const langBtn = document.querySelector('.lang-btn');
  if (langBtn) {
    langBtn.addEventListener('click', async () => {
      const newLang = langBtn.dataset.lang;
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang: newLang })
      });
      location.reload();
    });
  }

  // Intensity toggle
  document.querySelectorAll('.intensity-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.val;
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intensity: val })
      });
      location.reload();
    });
  });
});
