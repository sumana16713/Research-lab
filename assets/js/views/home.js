/**
 * Home page: one simple column, written in the first person.
 *   hello · things to play with (the four studies) · projects · experience ·
 *   interests · say hi.
 * The CV lives on its own page (views/cv.js).
 */
import { person, agenda, labs, projects, experience, interests, education } from '../content.js';
import { esc, $, prefersReducedMotion } from '../lib/dom.js';
import { labPreview } from './previews.js';

const lowerField = (f) => (f.startsWith('AI') ? f : f[0].toLowerCase() + f.slice(1));

/* A small original doodle: crop rows on a little planet, with a satellite in
   orbit. Click it and the satellite takes a reading and the sprouts grow. */
const DOODLE = `
<svg viewBox="0 0 160 160" class="doodle-svg" aria-hidden="true">
  <circle cx="80" cy="80" r="50" class="d-orbit"/>
  <g class="d-planet">
    <circle cx="80" cy="80" r="30" class="d-ground"/>
    <path d="M56 72 Q80 66 104 72 M52 82 Q80 76 108 82 M55 92 Q80 86 105 92 M62 101 Q80 97 98 101" class="d-rows"/>
    <g class="d-sprouts">
      <path d="M68 64 v-8 M68 59 q-5 -4 -8 0 M68 59 q5 -4 8 0"/>
      <path d="M90 62 v-8 M90 57 q-5 -4 -8 0 M90 57 q5 -4 8 0"/>
    </g>
  </g>
  <g class="d-sat">
    <path d="M80 40 L66 64 L94 64 Z" class="d-beam"/>
    <rect x="73" y="25" width="14" height="10" rx="2" class="d-body"/>
    <rect x="57" y="27" width="13" height="6" rx="1" class="d-panel"/>
    <rect x="90" y="27" width="13" height="6" rx="1" class="d-panel"/>
  </g>
</svg>`;

export function renderHome(app) {
  const fields = person.fields.map(lowerField);
  const past = projects.filter((p) => p.kind === 'past');
  const ext = 'target="_blank" rel="me noopener"';

  app.innerHTML = `
  <div class="page">
    <section class="hello" aria-labelledby="hero-title">
      <h1 id="hero-title">Hi, I’m Sumana <span class="wave" aria-hidden="true">👋</span></h1>
      <p class="hello-line">I work on <span class="rotator" aria-hidden="true"><em>${esc(fields[0])}</em></span><span class="visually-hidden">${fields.map(esc).join(', ')}</span>.</p>
      <figure class="field">
        <canvas class="field-canvas" aria-label="Interactive satellite view of farm fields. Move over it to reveal crop health." role="img"></canvas>
        <button class="doodle" type="button" aria-label="Ping the satellite">${DOODLE}</button>
        <figcaption><span>🛰️ You’re the satellite. Move over the fields to see crop health.</span><span class="field-legend" aria-hidden="true"><i></i>stressed<i></i><i></i><i></i>healthy</span></figcaption>
      </figure>
      <p>I’m a graduate student at Columbia University, graduating in December 2027. Before that I studied Computer Science and Business at Albany State University, where I did undergraduate research with NASA MINDS and NASA Better Together.</p>
      <p>Most of what I build turns imperfect measurements into decisions: a satellite index into a judgement about a field, a forecast into a battery dispatch, a set of interviews into a product requirement. I keep asking the same three things. <mark>What does the system actually know?</mark> <mark>How sure is it?</mark> <mark>And who answers for it when it’s wrong?</mark></p>
      <p>Right now I’m looking for <mark>research assistant roles at Columbia</mark> and <mark>AI safety fellowships</mark>.</p>
      <p>Find me on <a href="${esc(person.links.linkedin)}" ${ext}>LinkedIn</a> and <a href="${esc(person.links.github)}" ${ext}>GitHub</a>, or read my <a href="#/cv">one-page CV</a>.</p>
    </section>

    <section class="block" id="research" aria-labelledby="research-h">
      <h2 id="research-h"><span class="h-emoji" aria-hidden="true">🧪</span> Things you can play with</h2>
      <p class="block-intro">Four small interactive studies, one for each question I care about. Move the sliders and see what breaks. All the data is synthetic or fictional, and says so.</p>
      <ul class="study-list" id="labs">
        ${labs.map((l) => `
        <li class="study-${l.id}">
          <a href="#/lab/${l.id}">
            <span class="study-spark" aria-hidden="true">${labPreview(l.id)}</span>
            <span class="study-text">
              <span class="study-domain">${esc(l.domain)}</span>
              <span class="study-title">${esc(l.title)}${l.flagship ? ' <span class="badge">my favourite</span>' : ''}</span>
              <span class="study-q">${esc(agenda.questions.find((q) => q.lab === l.id)?.q || l.summary)}</span>
            </span>
          </a>
        </li>`).join('')}
      </ul>
    </section>

    <section class="block" id="projects" aria-labelledby="projects-h">
      <h2 id="projects-h"><span class="h-emoji" aria-hidden="true">🛠️</span> Projects</h2>
      <ul class="plain-list">
        ${past.map((p) => `<li><a href="#/project/${p.id}">${esc(p.title)}</a><span class="meta"> · ${esc(p.org)}, ${esc(p.dates)}</span><span class="desc">${esc(p.summary)}</span></li>`).join('')}
      </ul>
    </section>

    <section class="block" id="experience" aria-labelledby="experience-h">
      <h2 id="experience-h"><span class="h-emoji" aria-hidden="true">🧭</span> Where I’ve been</h2>
      <ul class="plain-list compact">
        ${experience.map((e) => `<li><strong>${esc(e.role)}</strong>, ${esc(e.org)}<span class="meta"> · ${esc(e.dates)}</span></li>`).join('')}
      </ul>
      <p class="aside">${esc(education[1].degree)}, ${esc(education[1].school)}, GPA 3.7. Fun fact: I played NCAA Division II tennis there on a full scholarship 🎾</p>
    </section>

    <section class="block" id="interests" aria-labelledby="interests-h">
      <h2 id="interests-h"><span class="h-emoji" aria-hidden="true">🔭</span> What I want to dig into</h2>
      <ul class="plain-list">
        ${interests.map((i) => `<li><strong>${esc(i.title)}.</strong> <span class="dim">${esc(i.body)}</span></li>`).join('')}
      </ul>
    </section>

    <section class="block say-hi" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h"><span class="h-emoji" aria-hidden="true">💌</span> Say hi</h2>
      <p>The fastest way to reach me is a <a href="${esc(person.links.linkedin)}" ${ext}>message on LinkedIn</a>${person.links.email ? ` or an email to <a href="mailto:${esc(person.links.email)}">${esc(person.links.email)}</a>` : ''}. Bonus points if you open with your favourite crop 🌱</p>
      <p class="ask">Ask me about <a class="ask-topic" href="#/lab/${esc(labs[0].id)}">${esc(labs[0].short)}</a></p>
    </section>
  </div>`;

  const timers = [];
  const reduced = prefersReducedMotion();

  // Gently rotating words: the hello line and the "Ask me about" topic.
  const rotate = (el, items, render, ms) => {
    if (!el || reduced) return;
    let i = 0;
    timers.push(setInterval(() => {
      if (el.matches(':hover, :focus-within')) return;
      el.classList.add('is-out');
      setTimeout(() => { i = (i + 1) % items.length; render(items[i]); el.classList.remove('is-out'); }, 300);
    }, ms));
  };
  const rot = $('.rotator', app);
  rotate(rot, fields, (f) => { rot.innerHTML = `<em>${esc(f)}</em>`; }, 2200);
  const ask = $('.ask-topic', app);
  rotate(ask, labs, (l) => { ask.textContent = l.short; ask.href = `#/lab/${l.id}`; }, 2600);

  // The doodle: each click takes a reading and the sprouts grow a little.
  let pings = 0;
  const doodle = $('.doodle', app);
  doodle.addEventListener('click', () => {
    pings += 1;
    doodle.classList.remove('is-pinging'); void doodle.offsetWidth; doodle.classList.add('is-pinging');
    doodle.style.setProperty('--grow', String(Math.min(1 + pings * 0.15, 2)));
    doodle.setAttribute('aria-label', `Ping the satellite (${pings} reading${pings === 1 ? '' : 's'} taken)`);
  });

  // --- The field: a synthetic satellite view. The cursor is the satellite;
  // cells near it reveal a crop-health colour and fade back slowly.
  const canvas = $('.field-canvas', app);
  const ctx = canvas.getContext('2d');
  const CELL = 12;
  let cols = 0, rows = 0, health = [], seen = [], raf = 0, lens = null, t = 0, idle = true, visible = true;
  const SOIL = [236, 226, 204];
  const RAMP = [[196, 120, 84], [214, 170, 92], [196, 190, 110], [140, 160, 96], [92, 130, 80]];
  const ramp = (v) => { const x = Math.max(0, Math.min(0.999, v)) * (RAMP.length - 1); const i = Math.floor(x), f = x - i; return RAMP[i].map((c, k) => c + (RAMP[i + 1][k] - c) * f); };
  const build = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / CELL); rows = Math.ceil(h / CELL);
    // parcels: a few rectangular fields, each with its own health and a dry patch
    const parcels = [];
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let x = 0; x < cols;) { const pw = 6 + Math.floor(rnd() * 10); for (let y = 0; y < rows;) { const ph = 4 + Math.floor(rnd() * 6); parcels.push({ x, y, w: pw, h: ph, base: 0.35 + rnd() * 0.6, dx: x + rnd() * pw, dy: y + rnd() * ph }); y += ph; } x += pw; }
    health = new Float32Array(cols * rows); seen = new Float32Array(cols * rows);
    parcels.forEach((p) => { for (let i = p.x; i < Math.min(cols, p.x + p.w); i++) for (let j = p.y; j < Math.min(rows, p.y + p.h); j++) {
      const edge = (i === p.x || j === p.y) ? -0.5 : 0;
      const dry = Math.exp(-((i - p.dx) ** 2 + (j - p.dy) ** 2) / 10) * 0.55;
      health[j * cols + i] = Math.max(0, p.base - dry + (rnd() - 0.5) * 0.08 + edge);
    } });
  };
  const draw = () => {
    t += 1;
    if (idle && !reduced) lens = { x: canvas.clientWidth * (0.5 + 0.38 * Math.sin(t / 140)), y: canvas.clientHeight * (0.5 + 0.3 * Math.sin(t / 90)) };
    const R = 64;
    ctx.fillStyle = '#e4d8bd'; ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = j * cols + i;
      if (lens) { const d = Math.hypot(i * CELL + CELL / 2 - lens.x, j * CELL + CELL / 2 - lens.y); if (d < R) seen[k] = Math.max(seen[k], 1 - (d / R) ** 2); }
      seen[k] *= 0.985;
      const h = health[k], c = h < 0 ? [222, 208, 178] : ramp(h), a = seen[k];
      ctx.fillStyle = `rgb(${SOIL.map((s0, q) => Math.round(s0 + (c[q] - s0) * a)).join(',')})`;
      ctx.fillRect(i * CELL, j * CELL, CELL - 1, CELL - 1);
    }
    if (lens) { ctx.strokeStyle = 'rgba(31,31,33,0.55)'; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(lens.x, lens.y, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); }
    if (visible) raf = requestAnimationFrame(draw);
  };
  const move = (e) => { const r = canvas.getBoundingClientRect(); const pt = e.touches ? e.touches[0] : e; lens = { x: pt.clientX - r.left, y: pt.clientY - r.top }; idle = false; };
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('touchmove', move, { passive: true });
  canvas.addEventListener('pointerleave', () => { idle = true; });
  build();
  if (reduced) { seen.fill(1); }
  const fio = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } });
  fio.observe(canvas);
  const onResize = () => build();
  window.addEventListener('resize', onResize);

  return () => { timers.forEach(clearInterval); cancelAnimationFrame(raf); fio.disconnect(); window.removeEventListener('resize', onResize); visible = false; };
}
