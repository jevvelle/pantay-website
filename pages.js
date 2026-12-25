/* Partner form destination: Apps Script Web App (Partner Inquiries sheet) */
const PARTNER_SHEET_URL = 'https://script.google.com/macros/s/AKfycbzTOF0a_P6Sw3DYMCAmXXqk92gzAqhWPcxo5FyfCVAEm4H32_Fnj_x0PC9uHYoJMElO/exec';

/* ===== INNER PAGES: logo fallback, feed, map, video, partner form. Loads after data.js ===== */
(async () => {
  await window.PANTAY_READY; /* content/*.json, loaded by data.js */
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Logo: try other likely file names, then fall back to a text wordmark */
  $$('img.brand-logo').forEach(img => {
    const alt = ['assets/logo-pantay.svg', 'assets/logo.png', 'logo.png', 'assets/logo-pantay.webp'];
    let i = 0;
    const fail = () => {
      if (i < alt.length) { img.src = alt[i++]; return; }
      const w = document.createElement('span'); w.className = 'brand-word'; w.textContent = 'PANTAY'; img.replaceWith(w);
    };
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0) fail();
  });

  /* Footer YouTube link follows the channel set in content/site.json */
  const ch = window.PANTAY_YOUTUBE_CHANNEL;
  if (ch) $$('a[href="https://www.youtube.com/"]').forEach(a => a.href = ch);

  /* Homepage video: loads only after a click (youtube-nocookie), so no cookies before consent */
  const yt = $('#yt');
  if (yt) {
    const id = window.PANTAY_HOME_VIDEO_ID, btn = $('#ytPlay'), note = $('#ytNote');
    if (!id) { btn.disabled = true; }
    else {
      note.hidden = true;
      btn.addEventListener('click', () => {
        const f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
        f.title = 'PANTAY video'; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
        yt.replaceChildren(f);
      });
    }
  }

  /* Project logo carousel: logo-only cards that move, full details below.
     Logos: assets/projects/<slug>.png (real) then <slug>.svg (placeholder).
     Details come from content/projects.json. */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* Rebuild each pillar's project list from content/projects.json. The HTML list stays as a fallback. */
  const list = window.PANTAY_PROJECT_LIST || [];
  if (list.length) $$('ul.pcards').forEach(ul => {
    const pillar = ul.closest('section').id;
    ul.replaceChildren(...list.filter(x => x.pillar === pillar).map(x => {
      const li = document.createElement('li'); li.className = 'pcard'; li.dataset.slug = x.slug; li.dataset.logo = x.logo || '';
      li.innerHTML = '<div class="plogo"><span class="pname"></span></div><h4></h4><p></p>';
      li.querySelector('.pname').textContent = x.label || x.name;
      li.querySelector('h4').textContent = x.name;
      li.querySelector('p').textContent = x.tagline || '';
      return li;
    }));
  });

  $$('ul.pcards').forEach(ul => {
    const cards = $$('.pcard', ul).map(li => ({
      slug: li.dataset.slug, logo: li.dataset.logo, name: $('h4', li).innerHTML, plain: $('h4', li).textContent,
      desc: ($('p', li) || {}).textContent || '', ini: ($('.pname', li).textContent.match(/[A-Za-z0-9]/g) || ['P']).slice(0, 2).join('').toUpperCase()
    }));
    if (!cards.length) return;
    const car = document.createElement('div'); car.className = 'car';
    car.innerHTML = '<div class="car-track" tabindex="-1"></div><div class="car-cap" aria-live="polite"></div><div class="car-ctl"><button type="button" class="car-btn" data-d="-1" aria-label="Previous projects">‹</button><div class="car-dots"></div><button type="button" class="car-btn" data-d="1" aria-label="Next projects">›</button></div>';
    const track = $('.car-track', car), cap = $('.car-cap', car), dots = $('.car-dots', car);
    const btns = cards.map((c, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'car-card'; b.setAttribute('aria-pressed', 'false');
      const img = new Image(); img.alt = c.plain; img.loading = 'lazy'; let tried = 0;
      const srcs = [c.logo, 'assets/projects/' + c.slug + '.png', 'assets/projects/' + c.slug + '.svg'].filter(Boolean);
      img.onerror = () => { if (++tried < srcs.length) img.src = srcs[tried]; else { const m = document.createElement('span'); m.className = 'car-mono'; m.textContent = c.ini; img.replaceWith(m); } };
      img.src = srcs[0]; b.appendChild(img); track.appendChild(b);
      b.addEventListener('click', () => pick(i));
      return b;
    });
    ul.replaceWith(car);
    const per = () => Math.max(1, Math.floor((track.clientWidth + 16) / (btns[0].offsetWidth + 16)));
    const pages = () => Math.ceil(cards.length / per());
    const left = p => btns[Math.min(p * per(), cards.length - 1)].offsetLeft - btns[0].offsetLeft;
    const page = () => { let best = 0, d = 1e9; for (let p = 0; p < pages(); p++) { const x = Math.abs(track.scrollLeft - left(p)); if (x < d) { d = x; best = p; } } return best; };
    const D = window.PANTAY_PROJECTS || {};
    const pick = i => {
      btns.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
      const c = cards[i], x = D[c.slug] || {};
      let h = '<b>' + c.name + '</b>';
      if (c.desc) h += '<p class="tag">' + c.desc + '</p>';
      (x.about || []).forEach(t => h += '<p class="ctx">' + t + '</p>');
      if (x.period) h += '<p class="fact"><b>Period</b>' + x.period + '</p>';
      if (x.partners) h += '<p class="fact"><b>Partners</b>' + x.partners + '</p>';
      if (x.url) h += '<p class="fact"><a class="more-link" href="' + x.url + '">' + (x.cta || 'Learn more') + '</a></p>';
      cap.innerHTML = h;
    };
    const goPage = p => { const n = pages(); p = (p + n) % n; track.scrollTo({ left: left(p), behavior: reduce ? 'auto' : 'smooth' }); };
    const mark = () => { const p = page(); [...dots.children].forEach((d, j) => d.setAttribute('aria-current', j === p)); };
    const buildDots = () => { dots.innerHTML = ''; for (let p = 0; p < pages(); p++) { const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Page ' + (p + 1)); d.addEventListener('click', () => goPage(p)); dots.appendChild(d); } mark(); };
    $$('.car-btn', car).forEach(b => b.addEventListener('click', () => goPage(page() + Number(b.dataset.d))));
    let raf; track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(mark); });
    let paused = false, timer;
    ['pointerenter', 'focusin', 'touchstart'].forEach(e => car.addEventListener(e, () => paused = true, { passive: true }));
    ['pointerleave', 'focusout'].forEach(e => car.addEventListener(e, () => paused = false));
    if (!reduce) timer = setInterval(() => { if (!paused && !document.hidden) { goPage(page() + 1); } }, 4500);
    addEventListener('resize', buildDots); buildDots(); pick(0);
  });

  /* Feed (programs.html): everything in one list, newest first, filter by kind */
  const feed = $('#feed');
  if (feed && window.PANTAY_ARTICLES) {
    const KIND = { projects: 'Project', highlights: 'Highlight', insights: 'Insight', news: 'News' };
    const fmt = d => new Date(d + 'T00:00:00').toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
    const key = a => a.date || a.sort || '';
    const items = [...window.PANTAY_ARTICLES].sort((a, b) =>
      (b.pin || 0) - (a.pin || 0) || (!key(a) - !key(b)) || key(b).localeCompare(key(a)));
    /* Every card always has a picture: 1) assets/articles/<id>.jpg  2) the article's own preview image (Microlink)  3) a branded cover */
    const PAL = ['#F54E96', '#FCA4CC', '#FFE95E', '#19B04B', '#8DD8FB', '#C166A8'];
    const hash = str => [...str].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
    const probe = src => new Promise(r => { const i = new Image(); i.referrerPolicy = 'no-referrer'; i.onload = () => r(i.naturalWidth > 200 ? src : null); i.onerror = () => r(null); i.src = src; });
    const ogImage = async url => {
      const k = 'og:' + url;
      try { const c = sessionStorage.getItem(k); if (c !== null) return c || null; } catch (e) {}
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
      try {
        const r = await fetch('https://api.microlink.io/?url=' + encodeURIComponent(url), { signal: ctl.signal });
        const j = await r.json(), u = (j && j.data && j.data.image && j.data.image.url) || '';
        try { sessionStorage.setItem(k, u); } catch (e) {}
        return u || null;
      } catch (e) { return null; } finally { clearTimeout(t); }
    };
    const loadPhoto = async (a, ph, im) => {
      let src = await probe(a.photo || 'assets/articles/' + a.id + '.jpg');
      if (!src && a.url && /^https?:/.test(a.url) && !/facebook\.com|fb\.com/.test(a.url)) { const og = await ogImage(a.url); if (og) src = await probe(og); }
      if (src) { im.referrerPolicy = 'no-referrer'; im.onload = () => ph.classList.add('has'); im.src = src; }
    };
    /* Full stories open in a dialog so every card stays the same size */
    const dlg = document.createElement('dialog'); dlg.className = 'story-dlg';
    dlg.innerHTML = '<div class="sd-in"><button type="button" class="sd-x" aria-label="Close">×</button><div class="sd-body"></div></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    $('.sd-x', dlg).addEventListener('click', () => dlg.close());
    let opener = null;
    dlg.addEventListener('close', () => { document.documentElement.classList.remove('dlg-open'); if (opener) opener.focus(); });
    const openStory = (a, from) => {
      opener = from || null;
      let h = '<p class="cat">' + a.kicker + '</p><h2>' + a.title + '</h2>';
      if (a.period) h += '<p class="meta">' + a.period + '</p>';
      (a.meta || []).forEach(m => h += '<p class="meta">' + m + '</p>');
      if (a.sub) h += '<p class="sub">' + a.sub + '</p>';
      h += a.body.map(p => '<p>' + p + '</p>').join('');
      $('.sd-body', dlg).innerHTML = h; $('.sd-in', dlg).scrollTop = 0;
      document.documentElement.classList.add('dlg-open'); dlg.showModal();
    };
    const byId = {};
    items.forEach(a => {
      byId[a.id] = a;
      const el = document.createElement('article');
      el.className = 'story'; el.id = a.id; el.dataset.cat = a.cat;
      const kind = KIND[a.cat].toUpperCase(), n = hash(a.id), c = [0, 1, 2].map(i => PAL[(n + i * 2 + i) % 6]);
      const ext = a.url && a.url.startsWith('http');
      let h = '<div class="ph" style="--c1:' + c[0] + ';--c2:' + c[1] + ';--c3:' + c[2] + '"><span class="phk">' + a.kicker + '</span><img alt="" loading="lazy"></div>';
      h += '<p class="cat">' + kind + '</p><h3>' + a.title + '</h3>';
      if (a.date) h += '<p class="meta">' + fmt(a.date) + '</p>';
      else if (a.period) h += '<p class="meta">' + a.period + '</p>';
      if (a.sub) h += '<p class="' + (a.cat === 'highlights' ? 'sub' : 'desc') + '">' + a.sub + '</p>';
      h += '<div class="cta-row">';
      if (a.body && a.body.length) h += '<button type="button" class="more-link" data-open="' + a.id + '">Read the full story</button>';
      else if (a.url) h += '<a class="more-link" href="' + a.url + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + (a.ctaLabel || 'Read more') + (ext ? ' ↗<span class="sr"> (opens in a new tab)</span>' : '') + '</a>';
      else h += '<span class="soon">Write-up coming soon</span>';
      h += '</div>';
      el.innerHTML = h;
      feed.appendChild(el);
      if (a.cat !== 'projects') loadPhoto(a, el.querySelector('.ph'), el.querySelector('.ph img'));
    });
    feed.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openStory(byId[b.dataset.open], b); });

    const chips = $$('.filter [data-f]'), head = $('#feedh');
    const NAMES = { all: 'All', projects: 'Projects', highlights: 'Highlights', insights: 'Insights', news: 'News' };
    const apply = f => {
      $$('[data-cat]', feed).forEach(g => g.hidden = f !== 'all' && g.dataset.cat !== f);
      chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.f === f));
      if (head) head.textContent = NAMES[f];
    };
    chips.forEach(c => c.addEventListener('click', () => apply(c.dataset.f)));
    const h = location.hash.slice(1), legacy = h === 'impact' ? 'highlights' : h;
    apply(NAMES[legacy] && legacy !== 'all' ? legacy : 'all');
    const target = h && document.getElementById(h);
    if (target && feed.contains(target)) {
      const op = target.querySelector('[data-open]'); if (op) setTimeout(() => openStory(byId[op.dataset.open], op), 350);
      requestAnimationFrame(() => { target.scrollIntoView({ block: 'start' }); target.classList.add('flash'); });
    }
  }

  /* Interactive map (about.html): one real map you can drag and zoom. Brand colors only. */
  const MAP = window.PANTAY_MAP || { volunteers: [], orgs: [] };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const isWeb = u => /^https?:/.test(u || '');
  const PALM = ['#F54E96', '#FCA4CC', '#FFE95E', '#19B04B', '#8DD8FB', '#C166A8'];
  const mono = name => { const w = name.replace(/\(.*?\)/g, '').split(/[\s\-–]+/).filter(x => /^[A-Za-z]/.test(x) && !/^(of|the|and|for|in)$/i.test(x)); const t = (w.length > 1 ? w.map(x => x[0]).join('') : (w[0] || name)).slice(0, 3).toUpperCase(); const h = [...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 5); return '<span class="omono" style="background:' + PALM[h % 6] + '">' + esc(t) + '</span>'; };
  const orgInner = o => '<span class="olog">' + (o.logo ? '<img src="' + esc(o.logo) + '" alt="" loading="lazy">' : mono(o.name)) + '</span><span class="oname">' + esc(o.name) + (isWeb(o.url) ? ' ↗' : '') + '</span>';
  const orgLink = o => o.url ? '<a href="' + esc(o.url) + '"' + (isWeb(o.url) ? ' target="_blank" rel="noopener"' : '') + '>' + orgInner(o) + '</a>' : '<div class="nolink">' + orgInner(o) + '</div>';
  const NS = 'http://www.w3.org/2000/svg';
  const SHORT = { I: 'Ilocos', CAR: 'Cordillera', II: 'Cagayan Valley', III: 'Central Luzon', NCR: 'NCR', 'IV-A': 'CALABARZON', MIMAROPA: 'MIMAROPA', V: 'Bicol', VI: 'Western Visayas', VII: 'Central Visayas', VIII: 'Eastern Visayas', NIR: 'Negros Island', IX: 'Zamboanga', X: 'Northern Mindanao', XI: 'Davao', XII: 'SOCCSKSARGEN', XIII: 'Caraga', BARMM: 'BARMM' };
  const mk = (tag, cls, attrs) => { const e = document.createElementNS(NS, tag); if (cls) e.setAttribute('class', cls); Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  $$('.tmap').forEach(box => {
    const M = window.PH_MAP; if (!M) return;
    const kind = box.dataset.map, wrap = box.closest('.mapwrap'), panel = $('[data-panel="' + kind + '"]', wrap);
    const orgsIn = c => MAP.orgs.filter(o => o.region === c);
    const lit = new Set((kind === 'volunteers' ? MAP.volunteers : MAP.orgs.map(o => o.region)).filter(c => M.regions[c]));
    const label = c => M.regions[c].name + (lit.has(c) && kind === 'network' ? ' · ' + orgsIn(c).length + (orgsIn(c).length > 1 ? ' orgs' : ' org') : '');
    let cur = [...lit][0] || null, cw = 0, ch = 0, fitW = 1, cam = { cx: M.w / 2, cy: M.h / 2, w: 1 }, anim = 0;

    /* DOM */
    const svg = mk('svg', 'mv', { role: 'group', 'aria-label': kind === 'volunteers' ? 'Map of the Philippines: regions with PANTAY volunteers' : 'Map of the Philippines: regions with partner organizations', preserveAspectRatio: 'none' });
    const els = {};
    Object.entries(M.regions).forEach(([c, r]) => {
      const g = mk('g', 'rg' + (lit.has(c) ? ' on' : ''), { 'data-c': c }); g.appendChild(mk('path', '', { d: r.d })); svg.appendChild(g); els[c] = g;
    });
    const leads = mk('svg', 'leads', { 'aria-hidden': 'true' });
    const pillBox = document.createElement('div'); pillBox.className = 'pills';
    const tip = document.createElement('div'); tip.className = 'maptip'; tip.hidden = true;
    const ctl = document.createElement('div'); ctl.className = 'mctl';
    ctl.innerHTML = '<button type="button" data-z="1" aria-label="Zoom in"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M7 1.5v11M1.5 7h11"/></svg></button><button type="button" data-z="-1" aria-label="Zoom out"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M1.5 7h11"/></svg></button><button type="button" data-z="0" aria-label="Show the whole map"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg></button>';
    box.replaceChildren(svg, leads, pillBox, ctl, tip);
    const hint = document.createElement('p'); hint.className = 'maphint'; hint.textContent = 'Drag to move. Pinch, tap + and −, or hold Ctrl and scroll to zoom.'; box.after(hint);

    const pills = {};
    [...lit].forEach(c => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'pill'; b.dataset.c = c; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', label(c));
      b.innerHTML = '<span class="dot"></span>' + esc(SHORT[c]) + (kind === 'network' ? '<i>' + orgsIn(c).length + '</i>' : '');
      b.addEventListener('click', () => select(c, true)); pillBox.appendChild(b); pills[c] = b;
    });

    /* camera */
    const clamp = () => { cam.w = Math.min(fitW, Math.max(fitW / 14, cam.w)); cam.cx = Math.min(M.w, Math.max(0, cam.cx)); cam.cy = Math.min(M.h, Math.max(0, cam.cy)); };
    const view = () => { const h = cam.w * ch / cw; return { vx: cam.cx - cam.w / 2, vy: cam.cy - h / 2, h, s: cw / cam.w }; };
    let queued = false;
    const render = () => { if (!cw) return; clamp(); const v = view(); svg.setAttribute('viewBox', v.vx + ' ' + v.vy + ' ' + cam.w + ' ' + v.h); box.classList.toggle('zoomed', cam.w < fitW * 0.97); if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; layout(); }); } };
    const zoomAt = (px, py, f) => { const v = view(), mx = v.vx + px / v.s, my = v.vy + py / v.s, w2 = Math.min(fitW, Math.max(fitW / 14, cam.w / f)), s2 = cw / w2; cam.w = w2; cam.cx = mx - px / s2 + w2 / 2; cam.cy = my - py / s2 + (w2 * ch / cw) / 2; };
    const fly = (to, ms = 480) => {
      cancelAnimationFrame(anim);
      if (reduce) { Object.assign(cam, to); render(); return; }
      const from = { ...cam }, t0 = performance.now();
      const step = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); cam.cx = from.cx + (to.cx - from.cx) * e; cam.cy = from.cy + (to.cy - from.cy) * e; cam.w = from.w * Math.pow(to.w / from.w, e); render(); if (k < 1) anim = requestAnimationFrame(step); };
      anim = requestAnimationFrame(step);
    };
    const fitCam = () => ({ cx: M.w / 2, cy: M.h / 2, w: fitW });
    const regionCam = c => { const [x0, y0, x1, y1] = M.regions[c].bb, bw = Math.max(x1 - x0, 40), bh = Math.max(y1 - y0, 40); return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: Math.max(fitW / 14, Math.min(fitW, Math.max(bw * 2.2, bh * 2.2 * cw / ch))) }; };

    /* labels that never overlap: push apart in screen space, draw a leader line when moved */
    const layout = () => {
      const v = view(), items = [], zf = fitW / cam.w, off = Math.max(0, 1 - (zf - 1) / 1.3) * Math.min(150, cw * 0.16);
      Object.entries(pills).forEach(([c, el]) => {
        const r = M.regions[c], ax = (r.cx - v.vx) * v.s, ay = (r.cy - v.vy) * v.s;
        const on = ax > -8 && ax < cw + 8 && ay > -8 && ay < ch + 8; el.hidden = !on;
        if (on) items.push({ el, c, ax, ay, x: ax + (r.cx < M.w / 2 ? -off : off), y: ay, w: el.offsetWidth, h: el.offsetHeight });
      });
      for (let it = 0; it < 80; it++) {
        let moved = false;
        for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
          const A = items[i], B = items[j], ox = (A.w + B.w) / 2 + 4 - Math.abs(A.x - B.x), oy = (A.h + B.h) / 2 + 4 - Math.abs(A.y - B.y);
          if (ox > 0 && oy > 0) {
            moved = true;
            if (oy <= ox) { const d = (A.y <= B.y ? -1 : 1) * oy / 2; A.y += d; B.y -= d; } else { const d = (A.x <= B.x ? -1 : 1) * ox / 2; A.x += d; B.x -= d; }
          }
        }
        items.forEach(a => { a.x = Math.min(cw - a.w / 2 - 4, Math.max(a.w / 2 + 4, a.x)); a.y = Math.min(ch - a.h / 2 - 4, Math.max(a.h / 2 + 4, a.y)); });
        if (!moved) break;
      }
      let ln = '';
      items.forEach(a => {
        a.el.style.transform = 'translate(' + (a.x - a.w / 2) + 'px,' + (a.y - a.h / 2) + 'px)';
        if (Math.hypot(a.x - a.ax, a.y - a.ay) > a.h * 0.75) ln += '<line x1="' + a.ax + '" y1="' + a.ay + '" x2="' + a.x + '" y2="' + a.y + '"/><circle cx="' + a.ax + '" cy="' + a.ay + '" r="4.5"/><circle class="core" cx="' + a.ax + '" cy="' + a.ay + '" r="2"/>';
      });
      leads.innerHTML = ln;
    };

    /* selection + panel */
    const showPanel = () => {
      if (!cur) { panel.innerHTML = ''; return; }
      panel.innerHTML = '<h3>' + esc(M.regions[cur].name) + '</h3>' + (kind === 'volunteers'
        ? '<p>PANTAY volunteers are active in this region.</p>'
        : '<ul class="orgs">' + orgsIn(cur).map(o => '<li>' + orgLink(o) + '</li>').join('') + '</ul>');
    };
    const paint = () => { Object.entries(els).forEach(([c, e]) => e.classList.toggle('sel', c === cur)); Object.entries(pills).forEach(([c, b]) => b.setAttribute('aria-pressed', c === cur)); };
    const select = (c, go) => { cur = c; paint(); showPanel(); if (go) fly(regionCam(c)); };

    /* pointer: drag to move, two fingers to pinch, click a lit region to select */
    const ptrs = new Map(); let down = null, pinch = null;
    const local = e => { const b = box.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    box.addEventListener('pointerdown', e => {
      if (e.target.closest('.mctl, .pill')) return;
      cancelAnimationFrame(anim); box.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, local(e));
      down = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, region: (e.target.closest('.rg.on') || {}).dataset ? e.target.closest('.rg.on').dataset.c : null };
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) }; down.moved = 99; }
      box.classList.add('grab');
    });
    box.addEventListener('pointermove', e => {
      const p = local(e);
      if (ptrs.has(e.pointerId)) {
        const prev = ptrs.get(e.pointerId); ptrs.set(e.pointerId, p);
        if (ptrs.size === 2 && pinch) {
          const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y); zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, d / pinch.d); pinch.d = d; render();
        } else if (ptrs.size === 1) {
          const dx = p.x - prev.x, dy = p.y - prev.y; if (down) down.moved += Math.abs(dx) + Math.abs(dy);
          if (down && down.moved > 5) { const k = cam.w / cw; cam.cx -= dx * k; cam.cy -= dy * k; render(); tip.hidden = true; }
        }
      } else {
        const r = e.target.closest && e.target.closest('.rg');
        if (r) { tip.textContent = label(r.dataset.c); tip.hidden = false; tip.style.left = p.x + 'px'; tip.style.top = p.y + 'px'; } else tip.hidden = true;
      }
    });
    const up = e => {
      if (down && e.type === 'pointerup' && down.id === e.pointerId && down.moved <= 5 && down.region) select(down.region, true);
      ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) { down = null; box.classList.remove('grab'); }
    };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    box.addEventListener('pointerleave', () => tip.hidden = true);
    box.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); cancelAnimationFrame(anim); const p = local(e); zoomAt(p.x, p.y, Math.exp(-e.deltaY * 0.0025)); render(); }, { passive: false });
    ctl.addEventListener('click', e => {
      const z = e.target.closest('button'); if (!z) return; const n = Number(z.dataset.z);
      if (n === 0) { fly(fitCam()); return; }
      const t = { ...cam }; t.w = Math.min(fitW, Math.max(fitW / 14, cam.w / (n > 0 ? 1.8 : 1 / 1.8))); fly(t, 260);
    });
    box.tabIndex = 0;
    box.addEventListener('keydown', e => {
      const k = cam.w / cw * 60; const m = { ArrowLeft: [-k, 0], ArrowRight: [k, 0], ArrowUp: [0, -k], ArrowDown: [0, k] }[e.key];
      if (m) { e.preventDefault(); cam.cx += m[0]; cam.cy += m[1]; render(); } else if (e.key === '+' || e.key === '=') { zoomAt(cw / 2, ch / 2, 1.4); render(); } else if (e.key === '-') { zoomAt(cw / 2, ch / 2, 1 / 1.4); render(); }
    });

    /* size: fit the whole country first */
    const size = () => {
      const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; const first = !cw; cw = w; ch = h;
      fitW = Math.max(M.w, M.h * cw / ch); const wasFit = first || cam.w >= fitW * 0.97 || cam.w > fitW;
      if (wasFit) cam = fitCam(); render();
    };
    if (window.ResizeObserver) new ResizeObserver(size).observe(box); else addEventListener('resize', size);
    size(); paint(); showPanel();
  });
  const ol = $('#orgList');
  if (ol) {
    [...MAP.orgs].sort((a, b) => a.name.localeCompare(b.name)).forEach(o => { const li = document.createElement('li'); li.innerHTML = orgLink(o); ol.appendChild(li); });
    if (!MAP.orgs.length) ol.remove();
  }

  /* Partner form: validates on blur, then posts straight to the Google Sheet */
  const pf = document.getElementById('pf');
  if (pf) {
    const g = id => document.getElementById(id);
    const rules = [
      ['pf-first', v => !!v, 'First name is required.'],
      ['pf-last', v => !!v, 'Last name is required.'],
      ['pf-email', v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), 'Enter a valid email, for example name@example.com.'],
      ['pf-msg', v => !!v, 'Please write a message.']
    ];
    const check = ([id, ok, msg]) => {
      const el = g(id), good = ok(el.value.trim());
      el.setAttribute('aria-invalid', !good); g(id + 'e').textContent = good ? '' : msg; return good;
    };
    rules.forEach(r => { g(r[0]).addEventListener('blur', () => check(r)); g(r[0]).addEventListener('input', () => g(r[0]).getAttribute('aria-invalid') === 'true' && check(r)); });
    pf.addEventListener('submit', async e => {
      e.preventDefault();
      const bad = rules.filter(r => !check(r)); if (bad.length) { g(bad[0][0]).focus(); return; }
      const btn = pf.querySelector('[type="submit"]'), out = g('pf-msgout');
      if (btn.disabled) return;
      const fd = new FormData();
      fd.append('firstName', g('pf-first').value.trim());
      fd.append('lastName', g('pf-last').value.trim());
      fd.append('email', g('pf-email').value.trim());
      fd.append('message', g('pf-msg').value.trim());
      btn.disabled = true; out.textContent = 'Sending...';
      try {
        /* no-cors hides the reply, so a request that goes through counts as sent */
        await fetch(PARTNER_SHEET_URL, { method: 'POST', mode: 'no-cors', body: fd });
        pf.reset();
        out.textContent = 'Thank you. We received your message and will reply soon.';
      } catch (err) {
        out.textContent = 'Your message did not send. Please check your connection and try again, or email chika@pantay.org.';
      } finally { btn.disabled = false; }
    });
  }
})();