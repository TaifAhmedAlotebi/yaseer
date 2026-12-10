// Contact form: opens a pre-filled public issue on the site's GitHub repository.
const REPO = 'https://github.com/TaifAhmedAlotebi/yaseer';
const form = document.getElementById('contact-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const type = document.getElementById('c-type').value;
  const page = document.getElementById('c-page').value.trim();
  const msg = document.getElementById('c-msg').value.trim();
  const errEl = document.getElementById('c-err');
  if (msg.length < 10) { errEl.hidden = false; document.getElementById('c-msg').focus(); return; }
  errEl.hidden = true;
  const title = `${type}: ${msg.slice(0, 60)}`;
  const body = `${msg}\n\n${page ? `الصفحة: ${page}\n` : ''}المتصفح: ${navigator.userAgent}`;
  const url = `${REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  window.open(url, '_blank', 'noopener');
});
