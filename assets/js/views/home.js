/**
 * Home page, in the spirit of a plain academic homepage: a photo, a few short
 * paragraphs, and simple lists. Every fact comes from content.js.
 */
import { person, labs, projects, experience, honors } from '../content.js';
import { esc } from '../lib/dom.js';

const ROLES = [
  ['Technical Product Analyst', 'GSCE', '2026'],
  ['Software Engineer, Data & Platform', 'Sky Acres', '2024–2026'],
  ['Analyst Intern', 'Eli Lilly and Company', '2023'],
  ['Student Researcher', 'NASA MINDS and NASA Better Together', '2021–2024'],
  ['Co-founder', 'SquarExchange', '2021–2023'],
];

export function renderHome(app) {
  const ext = 'target="_blank" rel="me noopener"';
  const cases = projects.filter((p) => p.caseStudy && p.kind === 'past');
  app.innerHTML = `
  <div class="page">
    <section class="hello" aria-labelledby="hero-title">
      ${person.links.photo ? `<img class="portrait" src="${esc(person.links.photo)}" alt="Sumana Panuganti">` : ''}
      <h1 id="hero-title">Hi, I’m Sumana.</h1>
      <p>I’m a grad student at Columbia University. I like building things that turn messy real-world data (satellite images, sensor readings, interviews with farmers) into decisions people can actually trust.</p>
      <p>Before Columbia, I studied Computer Science and Business at Albany State University, where I played tennis on a full scholarship and did research with NASA. Since then I’ve built software for a farmland platform, worked on energy data, and started AgriOne, which helps farmers find funding they qualify for.</p>
      <p><strong>I’m looking for research assistant roles at Columbia and AI safety fellowships.</strong></p>
      <p>Find me on <a href="${esc(person.links.linkedin)}" ${ext}>LinkedIn</a> and <a href="${esc(person.links.github)}" ${ext}>GitHub</a>, or read my <a href="#/cv">CV</a>.</p>
    </section>

    <section class="block" id="research" aria-labelledby="research-h">
      <h2 id="research-h">Things I built that you can play with</h2>
      <ul>${labs.map((l) => `<li><a href="#/lab/${l.id}">${esc(l.title)}</a></li>`).join('')}</ul>
    </section>

    <section class="block" id="experience" aria-labelledby="experience-h">
      <h2 id="experience-h">Experience</h2>
      <ul>${ROLES.map(([r, o, d]) => `<li>${esc(r)}, <strong>${esc(o)}</strong> <span class="dim">(${esc(d)})</span></li>`).join('')}</ul>
    </section>

    <section class="block" id="projects" aria-labelledby="projects-h">
      <h2 id="projects-h">Projects</h2>
      <ul>${cases.map((p) => `<li><a href="#/project/${p.id}">${esc(p.title)}</a> <span class="dim">(${esc(p.dates)})</span></li>`).join('')}</ul>
    </section>

    <section class="block" id="awards" aria-labelledby="awards-h">
      <h2 id="awards-h">Awards</h2>
      <ul>${honors.slice(0, 4).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    </section>

    <section class="block" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Contact</h2>
      <p>Send me a <a href="${esc(person.links.linkedin)}" ${ext}>message on LinkedIn</a>${person.links.email ? ` or email <a href="mailto:${esc(person.links.email)}">${esc(person.links.email)}</a>` : ''}. I’m always up for talking about research, satellites, farms or AI safety.</p>
    </section>
  </div>`;
  return null;
}
