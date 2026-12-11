(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const IMGS = window.IMGS || {};
  const imgTag = (name) => (name && IMGS[name]) ? '<img src="' + IMGS[name] + '" alt="">' : '';

  // ---------- Sample data ----------
  const COLL = { decor: 'Northern Lights', fire: 'Yorkshire Embers', garden: 'Wild Britain' };
  const NEW = '__new__';
  const media = [
    { id: 'hero-forge', file: 'hero-forge.jpg', alt: 'Blacksmith at the anvil', used: ['Home page'] },
    { id: 'andrew', file: 'andrew.jpg', alt: 'Andrew Green at the anvil', used: ['Home page', 'About'] },
    { id: 'commission-sculpture', file: 'commission-sculpture.jpg', alt: 'Garden sculpture', used: ['Home page', 'Commissions'] },
    { id: 'experiences', file: 'experiences.jpg', alt: 'Blacksmith experience day', used: ['Home page', 'Experiences'] },
    { id: 'own-idea', file: 'own-idea.jpg', alt: 'Glowing spiral on the forge', used: ['Home page'] },
    { id: 'collection-logholder', file: 'collection-logholder.jpg', alt: 'Log holder and fireside companion set', used: ['Shop: Log holders'] },
    { id: 'signature-gate', file: 'signature-gate.jpg', alt: 'Wrought iron arch and gates', used: ['Signature: Garden arch and gates'] },
    { id: 'project-globe', file: 'project-globe.jpg', alt: 'Light fitting globe installed', used: ['Signature: Light fitting globe'] },
    { id: 'project-winerack', file: 'project-winerack.jpg', alt: 'Wine rack', used: ['Signature: Wine rack'] },
    { id: 'sketch', file: 'sketch.jpg', alt: "Customer's original sketch", used: ['Signature: Light fitting globe'] }
  ];
  const items = [
    { n: 'Large flat bar candle set', c: 'decor', d: '40 x 6mm flat bar, around 500mm high.', img: null, show: true },
    { n: 'Medium flat bar candle set', c: 'decor', d: '30 x 6mm flat bar, around 300mm high.', img: null, show: true },
    { n: 'Large angle iron double candle holder', c: 'decor', d: 'Two stems at varying heights.', img: null, show: true },
    { n: 'Double Northern Lights candle holder', c: 'decor', d: 'Single one-off design, around 600mm high.', img: null, show: true },
    { n: 'Calla lily candles', c: 'decor', d: 'Single, 300mm high. Trio, 400mm high.', img: null, show: true },
    { n: 'Rose and leaf candle holder', c: 'decor', d: 'Hand-forged botanical detail.', img: null, show: true },
    { n: 'Log holders', c: 'fire', d: 'Flat bar, square bar with wrapped handles, or traditional rectangular. Several sizes.', img: 'collection-logholder', show: true },
    { n: 'Companion sets', c: 'fire', d: 'Cruciform, tri-support with round base, or a larger set. Around 600mm high.', img: null, show: true },
    { n: 'Pokers', c: 'fire', d: "Shepherd's crook, leaf wrap or punched top, with varying handle designs.", img: null, show: true },
    { n: 'Bird feeders', c: 'garden', d: 'One-leaf, two-leaf and traditional square bar with ivy wrap.', img: null, show: true },
    { n: 'Mushrooms', c: 'garden', d: 'Small 125mm and large 200mm caps, in several heights.', img: null, show: true },
    { n: 'Reed and bulrush sculpture', c: 'garden', d: 'Three-leaf garden sculpture, around 1.5m high.', img: null, show: true },
    { n: 'Organic garden gate', c: 'garden', d: 'Around 1.5m to 2.0m high.', img: null, show: true },
    { n: 'Garden arch', c: 'garden', d: 'Wall mounted or free standing. Design to be confirmed.', img: null, show: false },
    { n: 'Large sculpture', c: 'garden', d: 'One-off. Design to be confirmed.', img: null, show: false }
  ];
  items.forEach((x) => { x.p = x.p || ''; });
  items[4].p = '\u00a345'; items[6].p = 'From \u00a360';
  const projects = [
    { t: 'Garden arch and gates', img: 'signature-gate', show: true, sum: 'A wrought iron arch with matching gates.' },
    { t: 'Light fitting globe', img: 'project-globe', show: true, sum: 'A hand-forged globe light, from sketch to installation.', feat: true, steps: ['sketch', null, null, 'project-globe'] },
    { t: 'Wine rack', img: 'project-winerack', show: true, sum: 'A forged wine rack made to fit an alcove.' },
    { t: 'Garden sculpture', img: 'commission-sculpture', show: true, sum: 'A sculpture for a client\u2019s garden.' },
    { t: 'Project 5', img: null, show: false, sum: '' },
    { t: 'Project 6', img: null, show: false, sum: '' }
  ];
  const STEPS = ["The customer's idea", 'Design sketch', 'Forging and fabrication', 'Finished installation'];
  let steps = [];
  const enquiries = [
    { name: 'Sarah Mitchell', email: 'sarah.mitchell@example.com', phone: '07700 900123', topic: 'Commission', item: 'Garden arch', date: 'Today, 09:12', status: 'new',
      msg: "Hello Andrew,\n\nWe have a stone wall at the bottom of our garden and would love a wrought iron arch over a gate. I have attached a rough sketch. Could we talk about what is possible and roughly what it would cost?\n\nThanks, Sarah", att: 'sketch' },
    { name: 'Tom Hargreaves', email: 'tom.h@example.com', phone: '', topic: 'Experience', item: 'Two-person experience', date: 'Today, 07:40', status: 'new',
      msg: "Hi, I would like to book the two-person experience for me and my dad for his 60th birthday. Do you have any Saturdays free in March?" },
    { name: 'Priya Shah', email: 'priya.shah@example.com', phone: '07700 900456', topic: 'Shop enquiry', item: 'Calla lily candle holders', date: 'Yesterday, 18:05', status: 'new',
      msg: "Is the trio of calla lily candles available, and could you post it to Leeds? Thanks." },
    { name: 'David Cooper', email: 'dcooper@example.com', phone: '07700 900789', topic: 'Bring your own idea', item: '', date: 'Mon, 14:20', status: 'replied',
      msg: "I would like a forged fire basket based on a design I saw in a museum. I can send photos if that helps." },
    { name: 'Helen Wright', email: 'helen.w@example.com', phone: '', topic: 'General enquiry', item: '', date: 'Last week', status: 'archived',
      msg: "Do you run any group sessions for a team of eight?" }
  ];
  const pagesList = [
    ['Home', '/', 'Published', 'Today (draft changes)'], ['Commissions', '/commissions', 'Published', '2 weeks ago'],
    ['Signature', '/signature', 'Published', 'Last week'], ['Experiences', '/experiences', 'Published', '3 days ago'],
    ['Shop', '/shop', 'Published', 'Yesterday'], ['About', '/about', 'Published', '1 month ago'], ['Contact', '/contact', 'Published', '1 month ago']
  ];

  // ---------- Toast, modal ----------
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400);
  }
  const modal = $('#modal'), box = $('#box');
  function openModal(html, wide) { box.className = 'box' + (wide ? ' wide' : ''); box.innerHTML = html; modal.classList.add('show'); }
  function closeModal() { modal.classList.remove('show'); }
  modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  function confirmBox(title, text, okLabel, danger, cb) {
    openModal('<h2>' + esc(title) + '</h2><p>' + text + '</p><div class="actions"><button class="btn' + (danger ? ' danger' : '') + '" id="ok" type="button">' + esc(okLabel) + '</button><button class="btn ghost" data-close type="button">Cancel</button></div>');
    $('#ok').addEventListener('click', () => { closeModal(); cb(); });
  }

  // ---------- Unpublished changes ----------
  let changes = ['Home page: heading edited', 'Shop: Calla lily candles photo added'];
  function addChange(c) { if (changes.indexOf(c) < 0) changes.push(c); updatePending(); }
  function updatePending() {
    const n = changes.length, p = $('#pending');
    p.textContent = n ? n + ' unpublished change' + (n > 1 ? 's' : '') : 'Everything is published';
    p.classList.toggle('ok', !n);
    $('#publish').classList.toggle('off', !n);
    $('#dash-status').innerHTML = n
      ? 'You have <b>' + n + ' change' + (n > 1 ? 's' : '') + '</b> that visitors cannot see yet.'
      : 'The live website is up to date.';
    $('#dash-publish').classList.toggle('off', !n);
  }
  function publishFlow() {
    if (!changes.length) return;
    openModal('<h2>Publish to the live website?</h2><p>These changes will go live:</p><ul>' + changes.map((c) => '<li>' + esc(c) + '</li>').join('') +
      '</ul><div class="actions"><button class="btn" id="go" type="button">Publish now</button><button class="btn ghost" data-close type="button">Not yet</button></div><p class="note" style="margin:16px 0 0"><b>Note:</b> a real CMS keeps the previous version, so Andrew can undo a publish.</p>');
    $('#go').addEventListener('click', () => {
      closeModal();
      const li = document.createElement('li');
      li.innerHTML = '<span class="grow">Published ' + changes.length + ' change' + (changes.length > 1 ? 's' : '') + '</span><span class="when">Just now</span>';
      $('#dash-recent').prepend(li);
      changes = []; updatePending(); toast('Published. Your changes are now live.');
    });
  }
  $('#publish').addEventListener('click', publishFlow);
  $('#dash-publish').addEventListener('click', publishFlow);
  $('#viewsite').addEventListener('click', () => toast('This would open the live website in a new tab'));

  // ---------- Photo picker and photo fields ----------
  function pickPhoto(cb) {
    openModal('<h2>Choose a photo</h2><div class="media" id="pick-grid">' + media.map((m) =>
      '<button type="button" class="mt" data-id="' + m.id + '"><div class="im">' + imgTag(m.id) + '</div><div class="nm">' + esc(m.file) + '</div></button>').join('') +
      '</div><div class="actions" style="margin-top:16px"><a class="btn ghost small" href="#media" data-close>Upload a new photo</a><button class="btn ghost small" data-close type="button">Cancel</button></div>', true);
    $$('#pick-grid .mt').forEach((b) => b.addEventListener('click', () => { closeModal(); cb(b.dataset.id); }));
  }
  function setPhoto(f, id) {
    f.dataset.img = id || '';
    const t = $('.thumb', f);
    t.innerHTML = id ? imgTag(id) : 'No photo';
    t.classList.toggle('has', !!id);
    $('.remove', f).hidden = !id;
    $('.choose', f).textContent = id ? 'Change photo' : 'Choose photo';
    f.dispatchEvent(new CustomEvent('photochange', { bubbles: true }));
  }
  document.addEventListener('click', (e) => {
    const f = e.target.closest('.photo-field'); if (!f) return;
    if (e.target.closest('.choose')) pickPhoto((id) => { setPhoto(f, id); addChange('Photo changed: ' + (currentLabel())); });
    if (e.target.closest('.remove')) setPhoto(f, '');
  });
  function currentLabel() { return $('#title').textContent; }
  $$('.photo-field').forEach((f) => setPhoto(f, f.dataset.img));

  // ---------- Generic save / toast buttons ----------
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-save]');
    if (s) { addChange(s.dataset.save + ': edited'); toast('Saved as a draft. Publish when you are ready.'); }
    const t = e.target.closest('[data-toast]');
    if (t) toast(t.dataset.toast);
  });

  // ---------- Dashboard ----------
  function renderDash() {
    const n = enquiries.filter((x) => x.status === 'new' && !x.read).length;
    $('#enq-badge').textContent = n; $('#enq-badge').hidden = !n;
    $('#tile-enq').textContent = n + ' new message' + (n === 1 ? '' : 's');
    $('#dash-enq').innerHTML = enquiries.slice(0, 3).map((x, i) =>
      '<li><span class="grow"><a href="#enquiries" data-enq="' + i + '">' + esc(x.name) + '</a><br><span class="muted" style="font-size:13px">' + esc(x.topic) + '</span></span>' +
      (x.status === 'new' && !x.read ? '<span class="tag new">New</span>' : '') + '<span class="when">' + esc(x.date) + '</span></li>').join('');
    const noPhoto = items.filter((x) => !x.img && x.show).length;
    $('#dash-todo').innerHTML =
      '<li><span class="grow"><a href="#shop">' + noPhoto + ' shop items have no photo</a></span><span class="tag warn">Needs attention</span></li>' +
      '<li><span class="grow"><a href="#experiences">Experience prices and durations are not filled in</a></span><span class="tag warn">Needs attention</span></li>' +
      '<li><span class="grow"><a href="#settings">Add your Facebook and Instagram links</a></span><span class="tag warn">Needs attention</span></li>';
  }

  // ---------- Pages list ----------
  $('#pages-body').innerHTML = pagesList.map((p) =>
    '<tr><td><b>' + p[0] + '</b></td><td class="hide-m muted">' + p[1] + '</td><td><span class="tag ok">' + p[2] + '</span></td><td class="hide-m muted">' + p[3] +
    '</td><td style="text-align:right"><a class="btn ghost small" href="#page-edit">Edit</a></td></tr>').join('');

  // Page editor live preview
  const bind = { 'p-h1': 'pv-h1', 'p-em': 'pv-em', 'p-sub': 'pv-sub', 'p-lead': 'pv-lead' };
  function pvPage() { Object.keys(bind).forEach((k) => { $('#' + bind[k]).textContent = $('#' + k).value; }); $('#pv-img').innerHTML = imgTag($('[data-key=page-hero]').dataset.img); }
  Object.keys(bind).forEach((k) => $('#' + k).addEventListener('input', () => { pvPage(); addChange('Home page: text edited'); }));
  $('[data-key=page-hero]').addEventListener('photochange', pvPage);
  pvPage();
  $$('#seg button').forEach((b) => b.addEventListener('click', () => {
    $$('#seg button').forEach((x) => x.classList.toggle('on', x === b));
    $('#pv').classList.toggle('mobile', b.dataset.w === 'm');
  }));

  // ---------- Shop ----------
  let cur = -1;
  function fillColls() {
    const f = $('#shop-c'), keep = f.value || 'all';
    f.innerHTML = '<option value="all">All collections</option>' + Object.keys(COLL).map((k) => '<option value="' + k + '">' + esc(COLL[k]) + '</option>').join('');
    f.value = COLL[keep] ? keep : 'all';
    const s = $('#i-coll'), cv = s.value;
    s.innerHTML = Object.keys(COLL).map((k) => '<option value="' + k + '">' + esc(COLL[k]) + '</option>').join('') + '<option value="' + NEW + '">+ Add a new collection\u2026</option>';
    if (COLL[cv]) s.value = cv;
  }
  fillColls();
  $('#i-coll').addEventListener('change', () => {
    const isNew = $('#i-coll').value === NEW;
    $('#newcoll-wrap').hidden = !isNew;
    if (isNew) $('#i-newcoll').focus();
  });
  function renderShop() {
    const q = $('#shop-q').value.trim().toLowerCase(), c = $('#shop-c').value;
    const rows = items.map((x, i) => ({ x, i })).filter((r) => (c === 'all' || r.x.c === c) && (!q || r.x.n.toLowerCase().indexOf(q) >= 0));
    $('#shop-body').innerHTML = rows.map((r) =>
      '<tr><td><span class="ord"><button data-mv="' + r.i + ':-1" type="button" aria-label="Move up" title="Move up">&#9650;</button><button data-mv="' + r.i + ':1" type="button" aria-label="Move down" title="Move down">&#9660;</button></span></td><td><div class="thumb' + (r.x.img ? ' has' : '') + '">' + (r.x.img ? imgTag(r.x.img) : 'No photo') + '</div></td>' +
      '<td><b>' + esc(r.x.n) + '</b>' + (r.x.img ? '' : '<br><span class="tag warn">Needs a photo</span>') + '</td>' +
      '<td class="hide-m muted">' + COLL[r.x.c] + '</td><td class="hide-m">' + (r.x.p ? esc(r.x.p) : '<span class="muted">Enquire</span>') + '</td>' +
      '<td><label class="sw sm"><input type="checkbox" data-vis="' + r.i + '"' + (r.x.show ? ' checked' : '') + '><span></span><span class="hide-m">' + (r.x.show ? 'Shown' : 'Hidden') + '</span></label></td>' +
      '<td style="text-align:right"><button class="btn ghost small" data-edit="' + r.i + '" type="button">Edit</button></td></tr>').join('') ||
      '<tr><td colspan="7" class="muted" style="padding:24px;text-align:center">No items match.</td></tr>';
    $('#shop-count').textContent = rows.length + ' of ' + items.length + ' items';
  }
  $('#shop-q').addEventListener('input', renderShop);
  $('#shop-c').addEventListener('change', renderShop);
  $('#shop-body').addEventListener('change', (e) => {
    const v = e.target.dataset.vis; if (v === undefined) return;
    items[v].show = e.target.checked; addChange('Shop: ' + items[v].n + (e.target.checked ? ' shown' : ' hidden'));
    renderShop(); renderDash();
  });
  $('#shop-body').addEventListener('click', (e) => {
    const m = e.target.closest('[data-mv]');
    if (m) {
      const a = m.dataset.mv.split(':'), i = +a[0], d = +a[1];
      let k = i + d; while (k >= 0 && k < items.length && items[k].c !== items[i].c) k += d;
      if (k < 0 || k >= items.length) { toast('Already at the ' + (d < 0 ? 'top' : 'bottom') + ' of ' + COLL[items[i].c]); return; }
      const t = items[i]; items[i] = items[k]; items[k] = t;
      addChange('Shop: order changed in ' + COLL[t.c]); renderShop(); return;
    }
    const b = e.target.closest('[data-edit]'); if (!b) return;
    cur = +b.dataset.edit; location.hash = 'item-edit';
  });
  function loadItem() {
    const x = cur >= 0 ? items[cur] : { n: '', c: 'decor', d: '', p: '', img: null, show: true };
    $('#item-h').textContent = cur >= 0 ? 'Edit shop item' : 'Add shop item';
    fillColls(); $('#i-name').value = x.n; $('#i-coll').value = x.c; $('#newcoll-wrap').hidden = true; $('#i-newcoll').value = ''; $('#i-desc').value = x.d; $('#i-price').value = x.p || ''; $('#i-show').checked = x.show;
    setPhoto($('[data-key=item-main]'), x.img);
    $('#item-del').hidden = cur < 0; pvItem();
  }
  function pvItem() {
    $('#ipv-name').textContent = $('#i-name').value || 'Item name';
    $('#ipv-desc').textContent = $('#i-desc').value; $('#ipv-price').textContent = $('#i-price').value;
    $('#ipv-img').innerHTML = imgTag($('[data-key=item-main]').dataset.img);
  }
  ['i-name', 'i-desc', 'i-price'].forEach((id) => $('#' + id).addEventListener('input', pvItem));
  $('[data-key=item-main]').addEventListener('photochange', pvItem);
  $('#add-photo').addEventListener('click', () => pickPhoto(() => toast('Extra photo added to this item')));
  $('#item-save').addEventListener('click', () => {
    const name = $('#i-name').value.trim();
    if (!name) { toast('Please give the item a name'); $('#i-name').focus(); return; }
    let coll = $('#i-coll').value;
    if (coll === NEW) {
      const cn = $('#i-newcoll').value.trim();
      if (!cn) { toast('Please type a name for the new collection'); $('#i-newcoll').focus(); return; }
      const dup = Object.keys(COLL).filter((k) => COLL[k].toLowerCase() === cn.toLowerCase())[0];
      if (dup) coll = dup; else { coll = 'c' + Date.now(); COLL[coll] = cn; addChange('Shop: collection "' + cn + '" created'); }
    }
    const x = { n: name, c: coll, d: $('#i-desc').value, p: $('#i-price').value.trim(), img: $('[data-key=item-main]').dataset.img || null, show: $('#i-show').checked };
    if (cur >= 0) items[cur] = x; else { let at = items.length; for (let q = items.length - 1; q >= 0; q--) if (items[q].c === x.c) { at = q + 1; break; } items.splice(at, 0, x); }
    addChange('Shop: ' + name + (cur >= 0 ? ' edited' : ' added'));
    toast('Saved as a draft. Publish when you are ready.');
    location.hash = 'shop';
  });
  $('#item-del').addEventListener('click', () => confirmBox('Delete this item?', 'This removes <b>' + esc(items[cur].n) + '</b> from the website. If you only want to hide it for now, use the "Show on the website" switch instead.', 'Delete item', true, () => {
    addChange('Shop: ' + items[cur].n + ' deleted'); items.splice(cur, 1); toast('Item deleted'); location.hash = 'shop';
  }));

  // ---------- Projects ----------
  let curP = -1;
  function renderProjects() {
    $('#proj-grid').innerHTML = projects.map((p, i) =>
      '<button class="pc" data-p="' + i + '" type="button"><div class="im">' + (p.img ? imgTag(p.img) : 'No photo yet') + '</div><div class="bd"><b>' + esc(p.t) + '</b><span class="tag ' + (p.show ? 'ok' : '') + '">' + (p.show ? 'Published' : 'Draft') + '</span>' + (p.feat ? ' <span class="tag">Featured</span>' : '') + '</div></button>').join('') +
      '<button class="pc add" data-p="-1" type="button">+ Add a project</button>';
  }
  $('#proj-grid').addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b) return; curP = +b.dataset.p; location.hash = 'project-edit'; });
  function loadProject() {
    const p = curP >= 0 ? projects[curP] : { t: '', img: null, show: false, sum: '', steps: [] };
    $('#proj-h').textContent = curP >= 0 ? 'Edit project' : 'Add a project';
    $('#pr-title').value = p.t; $('#pr-sum').value = p.sum || ''; $('#pr-feat').checked = !!p.feat; $('#pr-show').checked = p.show;
    $('#pr-quote').value = curP === 1 ? 'The globe is stunning and exactly what we imagined.' : '';
    setPhoto($('[data-key=proj-cover]'), p.img);
    steps = STEPS.map((s, i) => ({ t: s, img: (p.steps || [])[i] || '', cap: '' }));
    renderSteps();
  }
  function renderSteps() {
    $('#proj-steps').innerHTML = steps.map((s, i) =>
      '<div class="step" data-i="' + i + '"><div class="n">' + (i + 1) + '</div><div>' +
      '<div class="tools2"><input type="text" data-f="t" value="' + esc(s.t) + '" aria-label="Step title"><span class="ord">' +
      '<button type="button" data-act="up" aria-label="Move step up"' + (i === 0 ? ' disabled' : '') + '>&#9650;</button>' +
      '<button type="button" data-act="down" aria-label="Move step down"' + (i === steps.length - 1 ? ' disabled' : '') + '>&#9660;</button>' +
      '<button type="button" data-act="del" aria-label="Remove step">&#10005;</button></span></div>' +
      '<div class="photo-field" data-key="step' + i + '" data-img="' + esc(s.img) + '"><div class="thumb"></div><div class="btns"><button type="button" class="btn ghost small choose">Choose photo</button><button type="button" class="btn ghost small remove">Remove</button></div></div>' +
      '<label class="f" style="margin:0">Caption <small>(optional)</small><input type="text" data-f="cap" value="' + esc(s.cap) + '"></label></div></div>').join('');
    $$('#proj-steps .photo-field').forEach((f) => setPhoto(f, f.dataset.img));
  }
  $('#proj-steps').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const i = +b.closest('.step').dataset.i, a = b.dataset.act;
    if (a === 'del') { steps.splice(i, 1); }
    else { const k = i + (a === 'up' ? -1 : 1); const t = steps[i]; steps[i] = steps[k]; steps[k] = t; }
    addChange('Signature: steps changed'); renderSteps();
  });
  $('#proj-steps').addEventListener('input', (e) => { const f = e.target.dataset.f; if (f) steps[+e.target.closest('.step').dataset.i][f] = e.target.value; });
  $('#proj-steps').addEventListener('photochange', (e) => { const f = e.target.closest('.photo-field'); if (f) steps[+f.closest('.step').dataset.i].img = f.dataset.img; });
  $('#step-add').addEventListener('click', () => { steps.push({ t: 'New step', img: '', cap: '' }); renderSteps(); });
  $('#proj-save').addEventListener('click', () => {
    const t = $('#pr-title').value.trim();
    if (!t) { toast('Please give the project a title'); $('#pr-title').focus(); return; }
    const p = { t: t, sum: $('#pr-sum').value, img: $('[data-key=proj-cover]').dataset.img || null, show: $('#pr-show').checked, feat: $('#pr-feat').checked, steps: (curP >= 0 && projects[curP].steps) || [] };
    if (curP >= 0) projects[curP] = p; else projects.push(p);
    addChange('Signature: ' + t + (curP >= 0 ? ' edited' : ' added'));
    toast('Saved as a draft. Publish when you are ready.'); location.hash = 'projects';
  });

  // ---------- Media ----------
  let selM = 0;
  function renderMedia() {
    const q = $('#media-q').value.trim().toLowerCase(), un = $('#media-unused').checked;
    const list = media.map((m, i) => ({ m, i })).filter((r) => (!q || (r.m.file + ' ' + r.m.alt).toLowerCase().indexOf(q) >= 0) && (!un || !r.m.used.length));
    $('#media-grid').innerHTML = list.map((r) => '<button type="button" class="mt' + (r.i === selM ? ' on' : '') + '" data-m="' + r.i + '"><div class="im">' + imgTag(r.m.id) + '</div><div class="nm">' + esc(r.m.file) + '</div></button>').join('') ||
      '<p class="muted">No photos match.</p>';
    const m = media[selM], d = $('#media-detail');
    if (!m) { d.innerHTML = '<p class="muted">Select a photo to see its details.</p>'; return; }
    d.innerHTML = imgTag(m.id) + '<h3>' + esc(m.file) + '</h3>' +
      '<label class="f">Description <small>(for visitors who cannot see the photo)</small><input type="text" id="m-alt" value="' + esc(m.alt) + '"></label>' +
      '<p style="font-size:14px"><b>Used on:</b><br>' + (m.used.length ? m.used.map(esc).join('<br>') : '<span class="muted">Not used anywhere yet</span>') + '</p>' +
      '<div class="actions"><button class="btn small" id="m-save" type="button">Save</button><button class="btn danger small" id="m-del" type="button">Delete</button></div>';
    $('#m-save').addEventListener('click', () => { m.alt = $('#m-alt').value; toast('Description saved'); });
    $('#m-del').addEventListener('click', () => confirmBox('Delete this photo?', m.used.length ? 'This photo is used on <b>' + m.used.length + '</b> place' + (m.used.length > 1 ? 's' : '') + '. Those places would show a gap until you choose another photo.' : 'This photo is not used anywhere.', 'Delete photo', true, () => {
      media.splice(selM, 1); selM = 0; renderMedia(); toast('Photo deleted');
    }));
  }
  $('#media-grid').addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) { selM = +b.dataset.m; renderMedia(); } });
  $('#media-q').addEventListener('input', renderMedia);
  $('#media-unused').addEventListener('change', renderMedia);
  function addFiles(files) {
    let n = 0;
    Array.prototype.forEach.call(files, (f) => {
      if (!/^image\//.test(f.type)) return;
      const id = 'up-' + Date.now() + '-' + n++;
      IMGS[id] = URL.createObjectURL(f);
      media.unshift({ id: id, file: f.name, alt: '', used: [] });
    });
    if (n) { selM = 0; renderMedia(); addChange('Photos: ' + n + ' uploaded'); toast(n + ' photo' + (n > 1 ? 's' : '') + ' uploaded. Add a short description.'); }
  }
  $('#file').addEventListener('change', (e) => addFiles(e.target.files));
  const drop = $('#drop');
  ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', (e) => addFiles(e.dataTransfer.files));

  // ---------- Enquiries ----------
  let selE = 0;
  const STAT = { new: 'New', replied: 'Replied', archived: 'Archived' };
  function renderEnq() {
    $('#enq-list').innerHTML = enquiries.map((x, i) =>
      '<button type="button" class="em' + (i === selE ? ' on' : '') + (x.status === 'new' && !x.read ? ' unread' : '') + '" data-e="' + i + '"><div class="l1"><b>' + esc(x.name) + '</b><span class="muted" style="font-weight:400;font-size:13px">' + esc(x.date) + '</span></div>' +
      '<div class="l2">' + esc(x.topic) + (x.item ? ' &middot; ' + esc(x.item) : '') + '</div><div class="l3">' + esc(x.msg.replace(/\s+/g, ' ')) + '</div></button>').join('');
    const x = enquiries[selE];
    $('#enq-detail').innerHTML = '<h2>' + esc(x.name) + ' <span class="tag ' + (x.status === 'new' && !x.read ? 'new' : x.status === 'replied' ? 'ok' : '') + '">' + (x.status === 'new' && !x.read ? 'New' : x.status === 'new' ? 'Read' : STAT[x.status]) + '</span></h2>' +
      '<dl><dt>Email</dt><dd>' + esc(x.email) + '</dd><dt>Phone</dt><dd>' + (esc(x.phone) || '<span class="muted">Not given</span>') + '</dd><dt>About</dt><dd>' + esc(x.topic) + '</dd>' +
      (x.item ? '<dt>Item</dt><dd>' + esc(x.item) + '</dd>' : '') + '<dt>Received</dt><dd>' + esc(x.date) + '</dd></dl>' +
      '<div class="msg">' + esc(x.msg) + '</div>' + (x.att ? imgTag(x.att).replace('<img', '<img class="att"') + '' : '') +
      '<div class="actions"><a class="btn" href="mailto:' + esc(x.email) + '?subject=' + encodeURIComponent('Re: your ChimpsForge enquiry') + '">Reply by email</a>' +
      (x.status !== 'replied' ? '<button class="btn ghost" data-st="replied" type="button">Mark as replied</button>' : '') +
      (x.status !== 'archived' ? '<button class="btn ghost" data-st="archived" type="button">Archive</button>' : '<button class="btn ghost" data-st="new" type="button">Move back to inbox</button>') + '</div>';
  }
  $('#enq-list').addEventListener('click', (e) => { const b = e.target.closest('[data-e]'); if (!b) return; selE = +b.dataset.e; enquiries[selE].read = true; renderEnq(); renderDash(); });
  $('#enq-detail').addEventListener('click', (e) => {
    const b = e.target.closest('[data-st]'); if (!b) return;
    enquiries[selE].status = b.dataset.st; renderEnq(); renderDash(); toast('Marked as ' + STAT[b.dataset.st].toLowerCase());
  });
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-enq]'); if (a) selE = +a.dataset.enq; });

  // ---------- Booking calendar ----------
  const now = new Date();
  let calY = now.getFullYear(), calM = now.getMonth();
  const free = {}, booked = {};
  const key = (y, m, d) => y + '-' + (m + 1) + '-' + d;
  // sample data: some free Saturdays and two bookings in the next two months
  for (let k = 0; k < 3; k++) {
    const base = new Date(now.getFullYear(), now.getMonth() + k, 1);
    for (let d = 1; d <= 31; d++) {
      const dt = new Date(base.getFullYear(), base.getMonth(), d);
      if (dt.getMonth() !== base.getMonth()) break;
      if (dt > now && dt.getDay() === 6) free[key(dt.getFullYear(), dt.getMonth(), d)] = true;
    }
  }
  const fk = Object.keys(free); if (fk.length > 2) { booked[fk[1]] = 'Tom Hargreaves'; delete free[fk[1]]; booked[fk[3] || fk[2]] = 'Two-person experience'; delete free[fk[3] || fk[2]]; }
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function renderCal() {
    $('#cal-title').textContent = MONTHS[calM] + ' ' + calY;
    const first = (new Date(calY, calM, 1).getDay() + 6) % 7, days = new Date(calY, calM + 1, 0).getDate();
    let h = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => '<div class="dh">' + d + '</div>').join('');
    for (let i = 0; i < first; i++) h += '<span class="d"></span>';
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    for (let d = 1; d <= days; d++) {
      const k = key(calY, calM, d), past = new Date(calY, calM, d) < today;
      const cls = past ? 'past' : booked[k] ? 'booked' : free[k] ? 'free' : '';
      h += '<button type="button" class="' + cls + '" data-d="' + d + '"' + (booked[k] ? ' title="' + esc(booked[k]) + '"' : '') + '>' + d + '</button>';
    }
    $('#cal').innerHTML = h;
  }
  $('#cal').addEventListener('click', (e) => {
    const b = e.target.closest('[data-d]'); if (!b || b.classList.contains('past')) return;
    const k = key(calY, calM, +b.dataset.d);
    if (booked[k]) { toast('Booked: ' + booked[k]); return; }
    if (free[k]) delete free[k]; else free[k] = true;
    addChange('Experiences: availability changed'); renderCal();
  });
  $('#cal-prev').addEventListener('click', () => { calM--; if (calM < 0) { calM = 11; calY--; } renderCal(); });
  $('#cal-next').addEventListener('click', () => { calM++; if (calM > 11) { calM = 0; calY++; } renderCal(); });
  $('#exp-book').addEventListener('change', (e) => { $('#cal-wrap').hidden = e.target.value !== 'cal'; });
  renderCal();

  // ---------- Login / menu / notes ----------
  $('#login-form').addEventListener('submit', (e) => { e.preventDefault(); location.hash = 'dashboard'; });
  $('#signout').addEventListener('click', () => { location.hash = 'login'; });
  $('#burger').addEventListener('click', () => document.body.classList.toggle('menu'));
  $('#side').addEventListener('click', (e) => { if (e.target.closest('a')) document.body.classList.remove('menu'); });
  document.body.addEventListener('click', (e) => { if (document.body.classList.contains('menu') && !e.target.closest('#side') && !e.target.closest('#burger')) document.body.classList.remove('menu'); });
  $('#notes-toggle').addEventListener('click', () => {
    const off = document.body.classList.toggle('nonotes');
    $('#notes-toggle').textContent = off ? 'Show notes' : 'Hide notes';
  });

  // Theme: Light or Dark (remembered in this browser)
  const tBtn = $('#theme-toggle');
  function setTheme(dark) {
    document.body.classList.toggle('dark', dark);
    tBtn.textContent = 'Theme: ' + (dark ? 'Dark' : 'Light') + ' (click to switch)';
    try { localStorage.setItem('cf-admin-theme', dark ? 'dark' : 'light'); } catch (e) {}
  }
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('cf-admin-theme'); } catch (e) {}
  setTheme(savedTheme === 'dark');
  tBtn.addEventListener('click', () => setTheme(!document.body.classList.contains('dark')));

  // ---------- Routing ----------
  const TITLES = { dashboard: 'Dashboard', pages: 'Pages', 'page-edit': 'Edit page: Home', shop: 'Shop items', 'item-edit': 'Shop item', projects: 'Signature projects', 'project-edit': 'Signature project', experiences: 'Experiences', media: 'Photos', enquiries: 'Enquiries', settings: 'Settings' };
  const NAV = { 'page-edit': 'pages', 'item-edit': 'shop', 'project-edit': 'projects' };
  function route() {
    let id = location.hash.replace('#', '') || 'login';
    if (id === 'item-new') { cur = -1; id = 'item-edit'; history.replaceState(null, '', '#item-edit'); loadItem(); }
    else if (id === 'item-edit') { loadItem(); }
    if (id === 'project-edit') loadProject();
    if (id === 'login') { document.body.classList.add('login'); window.scrollTo(0, 0); return; }
    if (!TITLES[id]) id = 'dashboard';
    document.body.classList.remove('login', 'menu');
    $$('.view').forEach((v) => v.classList.toggle('show', v.id === 'view-' + id));
    $$('.side nav a').forEach((a) => a.classList.toggle('on', a.dataset.nav === (NAV[id] || id)));
    $('#title').textContent = TITLES[id];
    if (id === 'shop') { fillColls(); renderShop(); }
    if (id === 'projects') renderProjects();
    if (id === 'media') renderMedia();
    if (id === 'enquiries') { enquiries[selE].read = true; renderEnq(); renderDash(); }
    if (id === 'dashboard') renderDash();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  updatePending(); renderDash(); route();
})();
