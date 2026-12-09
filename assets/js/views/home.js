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
      <button class="doodle" type="button" aria-label="Ping the satellite">${DOODLE}</button>
      <h1 id="hero-title">Hi, I’m Sumana <span class="wave" aria-hidden="true">👋</span></h1>
      <p class="hello-line">I work on <span class="rotator" aria-hidden="true"><em>${esc(fields[0])}</em></span><span class="visually-hidden">${fields.map(esc).join(', ')}</span>.</p>
      <p>I’m a graduate student in Technology Management at Columbia University, graduating in December 2027. Before that I studied Computer Science and Business at Albany State University, where I did undergraduate research with NASA MINDS and NASA Better Together.</p>
      <p>Most of what I build turns imperfect measurements into decisions: a satellite index into a judgement about a field, a forecast into a battery dispatch, a set of interviews into a product requirement. I keep asking the same three things. <strong>What does the system actually know? How sure is it? And who answers for it when it’s wrong?</strong></p>
      <p>Right now I’m looking for <strong>research assistant roles at Columbia</strong> and <strong>AI safety fellowships</strong>.</p>
      <p>Find me on <a href="${esc(person.links.linkedin)}" ${ext}>LinkedIn</a> and <a href="${esc(person.links.github)}" ${ext}>GitHub</a>, or read my <a href="#/cv">one-page CV</a>.</p>
    </section>

    <section class="block" id="research" aria-labelledby="research-h">
      <h2 id="research-h">Things you can play with</h2>
      <p class="block-intro">Four small interactive studies, one for each question I care about. Move the sliders and see what breaks. All the data is synthetic or fictional, and says so.</p>
      <ul class="study-list" id="labs">
        ${labs.map((l) => `
        <li>
          <a href="#/lab/${l.id}">
            <span class="study-spark" aria-hidden="true">${labPreview(l.id)}</span>
            <span class="study-text">
              <span class="study-title">${esc(l.title)}${l.flagship ? ' <span class="badge">my favourite</span>' : ''}</span>
              <span class="study-q">${esc(agenda.questions.find((q) => q.lab === l.id)?.q || l.summary)}</span>
            </span>
          </a>
        </li>`).join('')}
      </ul>
    </section>

    <section class="block" id="projects" aria-labelledby="projects-h">
      <h2 id="projects-h">Projects</h2>
      <ul class="plain-list">
        ${past.map((p) => `<li><a href="#/project/${p.id}">${esc(p.title)}</a><span class="meta"> · ${esc(p.org)}, ${esc(p.dates)}</span><span class="desc">${esc(p.summary)}</span></li>`).join('')}
      </ul>
    </section>

    <section class="block" id="experience" aria-labelledby="experience-h">
      <h2 id="experience-h">Where I’ve been</h2>
      <ul class="plain-list compact">
        ${experience.map((e) => `<li><strong>${esc(e.role)}</strong>, ${esc(e.org)}<span class="meta"> · ${esc(e.dates)}</span></li>`).join('')}
      </ul>
      <p class="aside">${esc(education[1].degree)}, ${esc(education[1].school)}, GPA 3.7. Fun fact: I played NCAA Division II tennis there on a full scholarship 🎾</p>
    </section>

    <section class="block" id="interests" aria-labelledby="interests-h">
      <h2 id="interests-h">What I want to dig into</h2>
      <ul class="plain-list">
        ${interests.map((i) => `<li><strong>${esc(i.title)}.</strong> <span class="dim">${esc(i.body)}</span></li>`).join('')}
      </ul>
    </section>

    <section class="block say-hi" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Say hi</h2>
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

  return () => timers.forEach(clearInterval);
}
