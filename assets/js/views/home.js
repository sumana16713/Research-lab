/**
 * Home page: one simple column.
 *   hello · my story · technical experience · skills · research & projects · say hi.
 * Every fact here comes from content.js (my CV). The CV itself lives on its own page.
 */
import { person, labs, projects, experience, toolset } from '../content.js';
import { esc, $$, prefersReducedMotion } from '../lib/dom.js';

/* My story, as short chapters. Edit freely; keep every line true. */
const STORY = [
  { when: '2020', icon: '🎾', text: 'I started at Albany State University in Georgia, studying Computer Science and Business on a full NCAA Division II tennis scholarship. I finished my first year with the Highest Ranking Freshman Award.' },
  { when: '2021', icon: '🧬', text: 'I started doing research. In the Providencia Project I used Python to read RNA sequencing data and help biologists understand how bacteria respond to salicylate compounds. That same year I co-founded SquarExchange, and we grew it to more than 1,000 users from 40+ user interviews.' },
  { when: '2021–24', icon: '🚀', text: 'With NASA MINDS, I led a team of five teaching a computer-vision model to find craters for Mars rovers. The lesson stuck with me: a detector is only useful if you know where it fails. With NASA Better Together, we grew plants under simulated extraterrestrial conditions and presented the work in San Jose.' },
  { when: '2023', icon: '📊', text: 'I spent the summer at Eli Lilly building data pipelines on AWS that cut manual processing by 70%, and picked up the Best Design Award at the Eli Lilly Hackathon.' },
  { when: '2024–26', icon: '🛰️', text: 'After graduating, I joined Sky Acres as a software engineer, turning satellite data into decisions about farmland. Then at GSCE I built data workflows for energy and infrastructure planning. Alongside, I interviewed about 30 farmers about why funding is so hard to reach, which became AgriOne.' },
  { when: 'Now', icon: '🎓', text: 'I’m a graduate student at Columbia University. The question running through all of it: when a system turns imperfect measurements into a decision, what does it actually know, how sure is it, and who answers for it when it’s wrong? I’m looking for research assistant roles at Columbia and AI safety fellowships.' },
];

export function renderHome(app) {
  const ext = 'target="_blank" rel="me noopener"';
  const caseStudies = projects.filter((p) => p.caseStudy && p.kind === 'past');

  app.innerHTML = `
  <div class="page">
    <section class="hello" aria-labelledby="hero-title">
      <h1 id="hero-title">Sumana Panuganti</h1>
      <p class="hello-line">From tennis courts to Mars craters to farm fields seen from space. Now a graduate student at Columbia, building systems that turn messy data into decisions people can trust.</p>
      <p class="hello-links"><a href="${esc(person.links.linkedin)}" ${ext}>LinkedIn</a><a href="${esc(person.links.github)}" ${ext}>GitHub</a><a href="#/cv">CV</a><a href="#/s/contact">Contact</a></p>
    </section>

    <ul class="numbers" aria-label="A few numbers">
      <li><strong>2</strong><span>NASA research teams led</span></li>
      <li><strong>1,000+</strong><span>users for a startup I co-founded</span></li>
      <li><strong>70%</strong><span>less manual data work at Eli Lilly</span></li>
      <li><strong>~30</strong><span>farmers interviewed for AgriOne</span></li>
    </ul>

    <section class="block" id="story" aria-labelledby="story-h">
      <h2 id="story-h">My story</h2>
      <ol class="story">
        ${STORY.map((c) => `<li class="reveal"><span class="story-when">${esc(c.when)}</span><span class="story-icon" aria-hidden="true">${c.icon}</span><p>${esc(c.text)}</p></li>`).join('')}
      </ol>
    </section>

    <section class="block" id="experience" aria-labelledby="experience-h">
      <h2 id="experience-h">Technical experience</h2>
      <ol class="exp">
        ${experience.map((e) => `
        <li class="reveal">
          <div class="exp-head"><h3>${esc(e.role)}</h3><span class="exp-date">${esc(e.dates)}</span></div>
          <p class="exp-org">${esc(e.org)}</p>
          <ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
          <p class="exp-skills">${e.skills.map((s) => `<span>${esc(s)}</span>`).join('')}</p>
        </li>`).join('')}
      </ol>
      <div class="toolset"><h3>Tools I use</h3><p>${toolset.split(/, (?![^(]*\))/).map((t) => `<span>${esc(t)}</span>`).join('')}</p></div>
    </section>

    <section class="block" id="research" aria-labelledby="research-h">
      <h2 id="research-h">Research and projects</h2>
      <p class="block-intro">Interactive studies I built for this site. The data is synthetic or fictional and labelled as such.</p>
      <ul class="link-list" id="labs">
        ${labs.map((l) => `<li><a href="#/lab/${l.id}">${esc(l.title)}</a><span>${esc(l.domain)}</span></li>`).join('')}
      </ul>
      <p class="block-intro" id="projects">Case studies of past work:</p>
      <ul class="link-list">
        ${caseStudies.map((p) => `<li><a href="#/project/${p.id}">${esc(p.title)}</a><span>${esc(p.dates)}</span></li>`).join('')}
      </ul>
    </section>

    <section class="block" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Contact</h2>
      <p>The best way to reach me is a <a href="${esc(person.links.linkedin)}" ${ext}>message on LinkedIn</a>${person.links.email ? ` or an email to <a href="mailto:${esc(person.links.email)}">${esc(person.links.email)}</a>` : ''}. I’m always happy to talk about research, satellites, farms or AI safety.</p>
    </section>
  </div>`;

  // Chapters and roles fade in as you scroll to them.
  let io = null;
  if (!prefersReducedMotion() && 'IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    $$('.reveal', app).forEach((el) => io.observe(el));
  } else {
    $$('.reveal', app).forEach((el) => el.classList.add('is-in'));
  }
  return () => io?.disconnect();
}
