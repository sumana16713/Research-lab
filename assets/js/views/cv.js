/** CV page: the one-page summary, unchanged in content, with print and download. */
import { person, education, experience, presentations, honors, toolset } from '../content.js';
import { esc, $, download } from '../lib/dom.js';

export function renderCV(app) {
  app.innerHTML = `
  <div class="page cv-page" id="cv">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a> <span aria-hidden="true">/</span> <span>CV</span></nav>
    <h1 class="cv-title">Curriculum vitae</h1>
    <div class="cv-actions">
      ${person.links.cvPdf ? `<a class="btn btn-primary" href="${esc(person.links.cvPdf)}" download>Download CV (PDF)</a>` : ''}
      <button class="btn${person.links.cvPdf ? '' : ' btn-primary'}" data-action="print-cv">Print or save as PDF</button>
      <button class="btn" data-action="download-cv">Download as text</button>
    </div>
    <article class="cv-sheet" id="cv-sheet">
      <header><h2>${esc(person.name)}</h2><p>${person.fields.map(esc).join(' · ')}</p></header>
      <h4>Education</h4>
      <ul>${education.map((e) => `<li><strong>${esc(e.degree)}</strong>, ${esc(e.school)}, ${esc(e.dates)}${e.detail ? `. ${esc(e.detail)}` : ''}</li>`).join('')}</ul>
      <h4>Research experience</h4>
      <ul>${experience.filter((e) => e.group === 'Research').map((e) => `<li><strong>${esc(e.role)}</strong>, ${esc(e.org)}, ${esc(e.dates)}. ${esc(e.bullets[0])}</li>`).join('')}</ul>
      <h4>Industry experience</h4>
      <ul>${experience.filter((e) => e.group !== 'Research').map((e) => `<li><strong>${esc(e.role)}</strong>, ${esc(e.org)}, ${esc(e.dates)}</li>`).join('')}</ul>
      <h4>Presentations</h4>
      <ul>${presentations.map((p) => `<li>“${esc(p.title)}” (${esc(p.kind.toLowerCase())}), ${esc(p.venue)}, ${esc(p.date)}</li>`).join('')}</ul>
      <h4>Selected honours</h4>
      <ul>${honors.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <h4>Technical skills</h4>
      <p>${esc(toolset)}</p>
    </article>
  </div>`;

  $('.cv-actions', app).addEventListener('click', (e) => {
    const a = e.target.closest('[data-action]');
    if (!a) return;
    if (a.dataset.action === 'print-cv') { document.body.classList.add('print-cv'); window.print(); setTimeout(() => document.body.classList.remove('print-cv'), 500); }
    if (a.dataset.action === 'download-cv') download('Sumana-Panuganti-CV.txt', $('#cv-sheet', app).innerText);
  });
  return null;
}
