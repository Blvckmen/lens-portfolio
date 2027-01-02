/* Through the Lens portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* Everything over the lens: words, buttons, links, and the ordinary page people get when 3D isn't possible. */
(() => {
  const me = window.PORTFOLIO, $ = id => document.getElementById(id), root = document.documentElement;
  function help(text) { document.body.append(Object.assign(document.createElement('p'), { className: 'help', textContent: text })); root.classList.add('ready'); }
  if (!me) return help("content.js has a mistake in it, so the page can't read it. Look at the last line you changed: it's usually a missing comma or quote.");
  const list = v => Array.isArray(v) ? v : v ? [v] : []; me.shoots = list(me.shoots).map(s => ({ ...s, photos: list(s?.photos).filter(p => p?.file) })).filter(s => s.id && s.name && s.photos.length);
  if (!me.shoots.length) return help('content.js needs a list called shoots, with at least one that has an id, a name and a photo.');
  me.name = String(me.name || 'Your name'); me.colour = me.colour || '#FF7F4A'; me.cover = me.cover || me.shoots[0].photos[0].file;
  // Words are always added as plain text, never as code
  function el(tag, props = {}, ...kids) { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) if (v !== undefined && v !== null && v !== false) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v === true ? '' : v); e.append(...kids.filter(c => c !== null && c !== undefined && c !== false && c !== '')); return e; }
  const ICON = { left: 'M14.500 5.500 8 12l6.500 6.500', right: 'M9.500 5.500 16 12l-6.500 6.500', close: 'm6.500 6.500 11 11M17.500 6.500l-11 11' }, icon = n => { const s = el('span', { class: 'icon', 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICON[n]}"/></svg>`; return s; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), ask = new URLSearchParams(location.search), keep = { get(k) { try { return localStorage.getItem('lens-' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('lens-' + k, v); } catch { /* private window */ } } }, say = t => { $('says').textContent = ''; setTimeout(() => $('says').textContent = t, 40); };
  const all = me.shoots.flatMap((s, g) => s.photos.map((p, i) => ({ ...p, g, link: `${s.id}-${i + 1}` }))); let still = keep.get('still') ? keep.get('still') === 'yes' : calm.matches, lens = null, plain = false, at = -1, helped = 0;
  /* Dark words on light paper, light words on dark paper */
  const inkFor = c => { const d = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); d.fillStyle = c || '#fff'; d.fillRect(0, 0, 1, 1); const [r, g, b] = [...d.getImageData(0, 0, 1, 1).data].map(v => (v / 255) ** 2.2); return .2126 * r + .7152 * g + .0722 * b > .19 ? '#1B1214' : '#FFF6EA'; };

  $('title').textContent = me.name; $('title').style.setProperty('--fit', Math.min(1, 7.5 / Math.max(...me.name.split(/[\s-]+/).map(w => w.length))).toFixed(3)); if (me.name.length > 16) { $('title').style.setProperty('--fit', me.name.length > 24 ? .6 : .72); $('title').style.setProperty('--wide', '9em'); } $('home').textContent = me.name; $('intro').textContent = me.intro || ''; $('start').textContent = me.start || 'Look through the lens'; $('back').append(icon('left')); $('next').append(icon('right')); $('shut').append(icon('close')); $('shut').onclick = () => $('about').close(); $('about').addEventListener('click', e => { if (e.target === $('about')) $('about').close(); });
  const tabs = me.shoots.map((s, g) => { const b = el('a', { href: `#${s.id}-1` }, s.name); $('shoots').append(b); return b; }); $('shoots').addEventListener('click', e => { const b = e.target.closest('a'); if (b && !e.metaKey && !e.ctrlKey) { e.preventDefault(); go(`#${me.shoots[tabs.indexOf(b)].id}-1`); } });

  // ---- Where you are: nothing is the lens in the studio, #salt-2 is a photo -----------------------------------------------------------------
  function read(hash) { let h = ''; try { h = decodeURIComponent(hash.replace(/^#/, '')); } catch { /* not one of ours */ } return all.findIndex(p => p.link === h || (p.link === h + '-1')); }
  function go(hash) { if (location.hash !== hash) history.pushState(null, '', hash || location.pathname + location.search); show(); }
  const colour = c => { root.style.setProperty('--ink', inkFor(c)); root.style.setProperty('--wall', c); };
  function show({ focus = true } = {}) {
    const i = read(location.hash), was = at; at = i; root.classList.remove('sharp'); root.classList.toggle('looking', i >= 0);
    if (i < 0) { colour(me.colour); if (was >= 0) lens.leave(); if (focus) $('start').focus({ preventScroll: true }); return; }
    const p = all[i], s = me.shoots[p.g]; tabs.forEach((t, k) => k === p.g ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')); $('name').textContent = p.title || s.name; $('note').textContent = [s.name, p.note].filter(Boolean).join(', '); $('by').textContent = p.credit ? 'Photo by ' + p.credit : ''; $('alt').textContent = p.alt || ''; $('count').textContent = `${i + 1} of ${all.length}`; $('hint').hidden = helped > 1; helped++; lens.show(p, s.colour || me.colour, { quick: was >= 0 }); lens.preload(all[(i + 1) % all.length].file); if (focus && was < 0) $('next').focus({ preventScroll: true });
  }
  function sharp() { if (at < 0) return; const p = all[at]; colour(me.shoots[p.g].colour || me.colour); root.classList.add('sharp'); say([p.title || me.shoots[p.g].name, p.alt, p.credit && 'Photo by ' + p.credit].filter(Boolean).join('. ')); }
  const turn = d => go('#' + all[(at + d + all.length) % all.length].link); addEventListener('popstate', () => { if ($('about').open) $('about').close(); if (!plain) show(); });
  $('start').onclick = () => go('#' + all[0].link); $('home').onclick = () => plain ? scrollTo(0, 0) : go(''); $('back').onclick = () => turn(-1); $('next').onclick = () => turn(1); $('again').onclick = () => lens.unlock(); $('auto').onclick = () => lens.auto();
  /* On a phone, a swipe goes on or back: sideways, or up and down, starting anywhere, however short. taken() says when a swipe on the picture already means something else */
  function swipes(move, taken = () => false) {
    let s = null; const scrolls = b => { for (; b && b !== document.body; b = b.parentElement) if (b.scrollHeight > b.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(b).overflowY)) return true; return false; };
    addEventListener('touchstart', e => { const t = e.touches[0]; s = e.touches.length > 1 || root.classList.contains('plain') || document.querySelector('dialog[open]') || e.target.closest('input, textarea, select, #top, #menu') ? null : { x: t.clientX, y: t.clientY, t: e.timeStamp, picture: e.target.matches('canvas'), long: scrolls(e.target) }; }, { passive: true }); addEventListener('touchcancel', () => { s = null; });
    addEventListener('touchend', e => { const h = s; s = null; if (!h) return; const x = e.changedTouches[0].clientX - h.x, y = e.changedTouches[0].clientY - h.y, side = Math.abs(x) > Math.abs(y), far = side ? x : y; if (Math.abs(far) < 32 || (!side && h.long) || (h.picture && taken({ side, quick: e.timeStamp - h.t < 320 }))) return; move(-Math.sign(far)); });
  }
  swipes(d => { if (at >= 0) turn(d); else if (d > 0) go('#' + all[0].link); }, w => at < 0 ? w.side : lens.mode !== 'sharp');   // the ring comes first
  let rest = 0; addEventListener('wheel', e => { if (plain || e.ctrlKey || $('about').open || e.target.closest('#menu')) return; const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX, t = performance.now(); if (lens.mode === 'in') { rest = t + 500; lens.nudge(clamp(d * (e.deltaMode ? 30 : 1), -80, 80) * .0006); } else if (Math.abs(d) > 14 && t > rest) { rest = t + 900; if (at < 0) { if (d > 0) go('#' + all[0].link); } else turn(Math.sign(d)); } }, { passive: true });
  addEventListener('keydown', e => { if (plain || $('about').open || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === 'Escape') { if (!$('menu').hidden) { menu(false); $('menu-button').focus(); } else if (at >= 0) go(''); } else if (e.target.closest('#menu')) return; else if (e.key === 'ArrowRight') at < 0 ? go('#' + all[0].link) : turn(1); else if (e.key === 'ArrowLeft' && at >= 0) turn(-1); else if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && at >= 0) { e.preventDefault(); lens.nudge(e.key === 'ArrowUp' ? .016 : -.016); } });

  // ---- About and menu ----------------------------------------------------------------------------------------------------------------------------
  function aboutWords(a) {
    const w = el('div', { class: 'words' }, el('h2', {}, a.title || 'About')); for (const t of list(a.text)) w.append(el('p', {}, t));
    if (a.email) { const link = el('a', { class: 'address', href: 'mailto:' + a.email }, a.email), copy = el('button', { class: 'button', onclick: async () => { try { await navigator.clipboard.writeText(a.email); copy.textContent = 'Copied'; say('Address copied'); } catch { getSelection().selectAllChildren(link); copy.textContent = 'Press Ctrl+C or ⌘C'; } setTimeout(() => copy.textContent = 'Copy address', 2500); } }, 'Copy address'); w.append(el('div', { class: 'mail' }, link, copy)); }
    if (a.facts) { const dl = el('dl'); for (const [k, v] of Object.entries(a.facts)) dl.append(el('div', {}, el('dt', {}, k), el('dd', {}, v))); w.append(dl); } if (list(a.links).length) w.append(el('div', { class: 'links' }, ...a.links.map(l => el('a', { class: 'button', href: l.url, target: '_blank', rel: 'noopener' }, l.name, el('span', { class: 'unseen' }, ' (opens a new tab)'))))); return w;
  }
  function about() { const box = $('about').querySelector('div'); if (!box.childNodes.length) box.append(aboutWords(me.about || {})); $('about').showModal(); }
  const M = $('menu'), item = (t, f) => el('button', { onclick: f }, t), jump = f => () => { menu(false); f(); };
  M.append(el('div', {}, ...me.shoots.map(s => item(s.name, jump(() => plain ? $('shoot-' + s.id).scrollIntoView() : go(`#${s.id}-1`)))), me.about && item('About and contact', jump(() => plain ? $('shoot-about').scrollIntoView() : about()))));
  const motion = item('', () => { still = !still; keep.set('still', still ? 'yes' : 'no'); motion.textContent = still ? 'Turn motion on' : 'Turn motion off'; lens?.run(); }), page = item('See as a page', jump(() => plain ? toLens() : toPage())); motion.textContent = still ? 'Turn motion on' : 'Turn motion off'; M.append(el('div', { class: 'ways' }, page, motion)); if (me.credit) M.append(el('p', {}, 'Design by ', el('a', { href: 'https://danielobeng.dev', target: '_blank', rel: 'noopener' }, 'Daniel Obeng')));
  function menu(v) { M.hidden = !v; $('menu-button').setAttribute('aria-expanded', v); if (v) M.querySelector('button').focus(); } $('menu-button').onclick = () => menu(M.hidden); addEventListener('pointerdown', e => { if (!M.hidden && !e.target.closest('#menu, #menu-button')) menu(false); }, true); M.addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('#menu, #menu-button')) menu(false); });

  // ---- The same photos as an ordinary page ------------------------------------------------------------------------------------------------------------
  function toPage() {
    plain = true; root.classList.add('plain', 'ready'); root.classList.remove('looking', 'sharp'); lens?.pause(true); colour(me.colour); const P = $('page'); P.hidden = false;
    if (!P.childNodes.length) { for (const s of me.shoots) P.append(el('section', { id: 'shoot-' + s.id, style: `background:${s.colour || me.colour};color:${inkFor(s.colour || me.colour)}` }, el('h2', {}, s.name), el('div', { class: 'grid' }, ...s.photos.map(p => el('figure', {}, el('img', { src: p.file, alt: p.alt || '', loading: 'lazy' }), el('figcaption', {}, el('b', {}, p.title || ''), p.credit && ' Photo by ' + p.credit)))))); if (me.about) P.append(el('section', { id: 'shoot-about' }, aboutWords(me.about))); }
    page.textContent = 'Back to the lens'; page.hidden = motion.hidden = !lens; const i = read(location.hash); if (i >= 0) $('shoot-' + me.shoots[all[i].g].id).scrollIntoView(); else scrollTo(0, 0);
  }
  function toLens() { plain = false; root.classList.remove('plain'); $('page').hidden = true; page.textContent = 'See as a page'; lens.pause(false); at = -1; show({ focus: false }); }

  // ---- Start ---------------------------------------------------------------------------------------------------------------------------------------------
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  async function begin() {
    colour(me.colour); try {
      if (ask.has('page')) throw null; if (location.protocol === 'file:') throw new Error('Browsers do not let 3D scenes read photos from a folder. Put the site online, or run a local server, to see the lens.'); const q = ask.get('quality');
      lens = makeLens({ canvas: $('lens'), me, still: () => still, quality: q === null ? undefined : clamp(+q || 0, 0, 2), onFocus: sharp, onBlur: () => { root.classList.remove('sharp'); root.style.setProperty('--ink', '#FFF6EA'); }, onEnter: d => d ? turn(d) : go('#' + all[0].link), onLost: () => { lens = null; toPage(); } }); await lens.begin();
    } catch (error) { if (error) console.warn('This is the page version. ' + error.message); return toPage(); }
    root.classList.add('ready'); if (ask.has('test')) window.LENS = lens; if (read(location.hash) >= 0) show({ focus: false });
  }
  requestAnimationFrame(() => setTimeout(begin, 30));
})();
