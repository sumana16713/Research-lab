/**
 * Home page, in the spirit of a plain academic homepage: a photo, a few short
 * paragraphs, and simple lists. Every fact comes from content.js.
 */
import { person, labs, projects, experience, honors, presentations, education, writing } from '../content.js';
import { esc } from '../lib/dom.js';



export function renderHome(app) {
  const ext = 'target="_blank" rel="me noopener"';
  const cases = projects.filter((p) => p.caseStudy && p.kind === 'past');
  app.innerHTML = `
  <div class="page">
    <section class="hello" aria-labelledby="hero-title">
      ${person.links.photo ? `<img class="portrait" src="${esc(person.links.photo)}" alt="Sumana Panuganti">` : ''}
      <h1 id="hero-title">Hi, I’m Sumana.</h1>
      <p>I love books, especially the ones I have to put down halfway through a page because I’ve started arguing with the author in my head. I read a lot of psychology and philosophy, and I’m wildly optimistic about how long it takes to read “one more” Substack essay. Two hours later, I’m looking for someone who disagrees with the first author. I love to travel, too. A few days somewhere new can make me realize how many things I thought were universal were just things I was used to.</p>
      <p>I studied computer science at Albany State and played four years of NCAA Division II tennis. In college, I wrote code to look for craters on the Moon with a NASA MINDS student team and worked on data pipelines at Eli Lilly. After graduation, I joined SkyAcres, a startup where I helped turn satellite imagery into maps and dashboards for agriculture. The Moon was a fun place to start, but there’s a particular satisfaction in building something someone can use to make sense of a field they know better than you do.</p>
      <p>I’ve also worked at a startup focused on hydrogen energy and data centers. “The cloud” is a surprisingly breezy name for something that needs a lot of electricity and a very good cooling system. That work changed the kinds of questions I ask about sustainability. Where does the power come from? What does it take to keep the equipment running? What does building a data center mean for the people who live nearby?</p>
      <p>I’m now in New York studying technology management at Columbia. I’m also building AgriOne with a teammate. We’re exploring how small businesses access capital, and we’re still iterating. I like this stage of building, when one good conversation can make you look at a plan you were very pleased with yesterday and think, <em>Well, there goes that.</em></p>
      <p>AI safety is what I keep coming back to. It brings together a lot of what I like to think about. Psychology makes me curious about why we trust something that sounds certain. Philosophy makes me wonder what it means to be responsible for a decision you had five seconds to review. Working in energy gave me somewhere concrete to explore both.</p>
      <p>In my <a href="#/lab/safety">interactive study on human oversight</a>, I look at what happens when an AI system recommends rerouting power during an outage. Asking a human to approve it sounds straightforward. Now give that person a few seconds, incomplete information, and a very confident recommendation. What would they need to see to say, “Wait”? And when might waiting make things worse?</p>
      <p>That’s the question I’m spending more time on these days. If you have a book or an essay that might make me rethink it, I can always open one more tab.</p>
      <p class="find-me">Email me at <a href="mailto:${esc(person.links.email)}">${esc(person.links.email)}</a>, find me on <a href="${esc(person.links.linkedin)}" ${ext}>LinkedIn</a> and <a href="${esc(person.links.github)}" ${ext}>GitHub</a>, or read my <a href="#/cv">CV</a>.</p>
    </section>

    ${writing.length ? `<section class="block" id="writing" aria-labelledby="writing-h">
      <h2 id="writing-h">Writing</h2>
      <ul class="entries">${writing.map((w) => `<li><strong>${esc(w.title)}</strong> <span class="dim">(${esc(w.kind)}${w.status ? `, ${esc(w.status)}` : ''})</span>${w.with ? `<br><span class="dim">With ${esc(w.with)}</span>` : ''}${w.note ? `<br>${esc(w.note)}` : ''}</li>`).join('')}</ul>
    </section>` : ''}

    <section class="block" id="research" aria-labelledby="research-h">
      <h2 id="research-h">Things I built that you can play with</h2>
      <ul>${labs.map((l) => `<li><a href="#/lab/${l.id}">${esc(l.title)}</a></li>`).join('')}</ul>
    </section>


    <section class="block" id="experience" aria-labelledby="experience-h">
      <h2 id="experience-h">Experience</h2>
      <ul class="entries">${experience.map((e) => `<li><strong>${esc(e.role)}</strong>, ${esc(e.org)} <span class="dim">(${esc(e.dates)})</span><br>${esc(e.bullets[0])}</li>`).join('')}</ul>
    </section>

    <section class="block" id="projects" aria-labelledby="projects-h">
      <h2 id="projects-h">Projects</h2>
      <ul class="entries">${cases.map((p) => `<li><a href="#/project/${p.id}">${esc(p.title)}</a>, ${esc(p.org)} <span class="dim">(${esc(p.dates)})</span><br>${esc(p.summary)}</li>`).join('')}</ul>
    </section>

    <section class="block" id="education" aria-labelledby="education-h">
      <h2 id="education-h">Education</h2>
      <ul class="entries">${education.map((e) => `<li><strong>${esc(e.degree)}</strong>, ${esc(e.school)} <span class="dim">(${esc(e.dates)})</span>${e.detail ? `<br>${esc(e.detail)}` : ''}</li>`).join('')}</ul>
    </section>

    <section class="block" id="awards" aria-labelledby="awards-h">
      <h2 id="awards-h">Awards and honours</h2>
      <ul class="entries">${honors.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    </section>

    <section class="block" id="talks" aria-labelledby="talks-h">
      <h2 id="talks-h">Presentations</h2>
      <ul class="entries">${presentations.map((t) => `<li>“${esc(t.title)}”<br><span class="dim">${esc(t.kind)}, ${esc(t.venue)}, ${esc(t.date)}</span></li>`).join('')}</ul>
    </section>

    <section class="block" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Contact</h2>
      <p>Send me a <a href="${esc(person.links.linkedin)}" ${ext}>message on LinkedIn</a>${person.links.email ? ` or email <a href="mailto:${esc(person.links.email)}">${esc(person.links.email)}</a>` : ''}. I’m always up for talking about research, satellites, farms or AI safety.</p>
    </section>
  </div>`;
  return null;
}
