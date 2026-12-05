// FAQ accordion. Kept in a file of its own so the Content-Security-Policy
// (vercel.json) can forbid inline script.
document.addEventListener('click', function (e) {
  var btn = e.target.closest ? e.target.closest('.faq-q') : null;
  if (!btn) { return; }
  var open = btn.closest('.faq-item').classList.toggle('open');
  btn.setAttribute('aria-expanded', String(open));
});
