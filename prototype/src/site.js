(function () {
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('nav.main a');
  const parent = { signature: 'commissions', about: 'home', contact: 'home', logos: 'home' };

  // ---- Logo options: every logo is drawn from these builders so header and comparison page stay in sync ----
  const origEl = document.getElementById('orig-src');
  const ORIG = origEl ? origEl.src : '';
  const SYM = { b: 'cf-flame', c: 'cf-plain', d: 'cf-brow' };
  const mark = (v, px) => `<svg class="mk" width="${px}" height="${px}" aria-hidden="true"><use href="#${SYM[v]}"/></svg>`;
  const word = (px) => `<span class="wm" style="font-size:${px}px">CHIMPS<i>FORGE</i></span>`;
  const orig = (px) => `<img class="orig" src="${ORIG}" alt="ChimpsForge logo" style="height:${px}px">`;
  function drawLogo(v, h) {
    if (v === 'a') return orig(h);
    if (v[0] === 'm') return mark(v[1], h);              // mark only: mb, mc, md
    return `<span class="row">${mark(v, h)}${word(Math.round(h * 0.4))}</span>`; // b, c, d lockups
  }
  const HEADER_H = { a: 64, b: 54, c: 50, d: 50 };  let pick = 'b';
  try { pick = localStorage.getItem('cf-logo') || 'b'; if (!HEADER_H[pick]) pick = 'b'; } catch (e) {}
  if (window.CF_CLIENT) pick = 'b';
  function renderLogos() {
    document.querySelectorAll('.lk[data-v]').forEach((el) => { el.innerHTML = drawLogo(el.dataset.v, +el.dataset.h); });
    document.getElementById('header-logo').innerHTML = drawLogo(pick, HEADER_H[pick]);
    document.querySelectorAll('.pick').forEach((b) => {
      const on = b.dataset.pick === pick;
      b.classList.toggle('on', on);
      b.textContent = on ? 'Shown in header \u2713' : 'Use in header';
    });
  }
  document.querySelectorAll('.pick').forEach((b) => b.addEventListener('click', () => {
    pick = b.dataset.pick;
    try { localStorage.setItem('cf-logo', pick); } catch (e) {}
    renderLogos();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }));
  renderLogos();

  function show() {
    let id = location.hash.replace('#', '') || 'home';
    if (!document.getElementById('page-' + id)) id = 'home';
    pages.forEach((p) => p.classList.toggle('show', p.id === 'page-' + id));
    const nav = parent[id] || id;
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + nav));
    document.querySelector('nav.main').classList.remove('open');
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', show);
  show();

  document.querySelector('.burger').addEventListener('click', () =>
    document.querySelector('nav.main').classList.toggle('open'));

  // Style toggle: Bold (charcoal + orange) or Soft (his Excel mock-up)
  const tBtn = document.getElementById('theme-toggle');
  function setTheme(bold) {
    document.body.classList.toggle('bold', bold);
    tBtn.textContent = 'Style: ' + (bold ? 'Bold' : 'Soft') + ' (click to switch)';
    try { localStorage.setItem('cf-theme', bold ? 'bold' : 'soft'); } catch (e) {}
  }
  let saved = null;
  try { saved = localStorage.getItem('cf-theme'); } catch (e) {}
  setTheme(saved !== 'soft');
  tBtn.addEventListener('click', () => setTheme(!document.body.classList.contains('bold')));

  // Shop collection filter
  const tabs = document.querySelectorAll('.tabs button');
  tabs.forEach((b) => b.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('on'));
    b.classList.add('on');
    document.querySelectorAll('[data-collection]').forEach((el) => {
      el.classList.toggle('hidden', b.dataset.filter !== 'all' && el.dataset.collection !== b.dataset.filter);
    });
  }));

  // Enquiry links pre-fill the contact form
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-topic]');
    if (!a) return;
    document.getElementById('topic').value = a.dataset.topic;
    document.getElementById('message').value = a.dataset.item ? "I'm interested in: " + a.dataset.item + '\n\n' : '';
    document.getElementById('contact-form').classList.remove('hidden');
    document.getElementById('thanks').classList.add('hidden');
  });

  // Mock form submit (nothing is sent)
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.classList.add('hidden');
    document.getElementById('thanks').classList.remove('hidden');
  });
})();



