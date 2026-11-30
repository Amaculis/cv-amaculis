import { profile, projects, type Project } from './data';
import { displayHref, esc, extAttrs } from './content';
import { view } from './view';
import { fleetFigure, foodFigure, mountAnnealing, pharmaFigure } from './figures';

/*
 * The plain version of the CV: an ordinary scrolling page below the 3D desk, built from the same
 * data as the desk and the laptop. It needs no WebGL and prints as a clean PDF.
 *
 * It speaks the language of the homelab on the desk: cool instrument light, a precise wide
 * grotesque, data set as tables. Every project gets one large picture that shows what it is: the
 * real plots and recordings where they exist, a schematic where they do not.
 */

// the data uses " · " as a separator; on the page it is plain punctuation
const plain = (s: string) => s.replaceAll(' · ', ', ');
const same = (a: string, b?: string) => !!b && a.toLowerCase().replace(/\W+/g, '') === b.toLowerCase().replace(/\W+/g, '');
const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

// light sheet for the real plots (white artwork); dark one for the schematics, which share the page's colours
const sheet = (inner: string, caption: string, dark = false) => `<figure><div class="pg-sheet${dark ? ' pg-dark' : ''}">${inner}</div><figcaption>${esc(caption)}</figcaption></figure>`;

/** The pictures for a project: its real images, or a schematic of the idea. */
function art(p: Project) {
  const real = (p.images ?? []).map((im) =>
    im.screen
      ? `<figure><div class="pg-screen"><img src="${im.src}" alt="${esc(im.caption)}" loading="lazy" decoding="async"></div><figcaption>${esc(im.caption)}</figcaption></figure>`
      : sheet(`<img src="${im.src}" alt="${esc(im.caption)}" loading="lazy" decoding="async">`, im.caption),
  );
  if (real.length) return real.join('');
  switch (p.id) {
    case 'fleet-planner':
      return sheet(fleetFigure(), 'Schematic: buses on a timeline. A trip that overlaps another on the same bus never reaches the schedule.', true);
    case 'pharma-chain':
      return sheet(pharmaFigure(), 'Schematic: the records stay with the companies; the chain holds only hashes and times.', true);
    case 'food-delivery':
      return sheet(foodFigure(), 'Schematic: three vehicles, one depot, routes along real streets.', true);
    case 'vrp-annealing':
      return sheet('<canvas id="sa" aria-label="Live simulated annealing run"></canvas>', 'A live annealing run on a random map: add, remove, swap, move and 2-opt moves, Metropolis acceptance, geometric cooling. Same technique as the coursework, not its code.', true);
    default:
      return '';
  }
}

const project = (p: Project) => `
  <article class="pg-project" id="p-${esc(p.id)}">
    <div class="pg-text">
      <h3>${esc(p.title)}</h3>
      <p class="pg-tagline">${esc(p.tagline)}</p>
      ${p.headline ? `<p class="pg-headline">${esc(p.headline)}</p>` : ''}
      <dl class="pg-spec">
        <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>Type</dt><dd>${esc(plain(p.kind))}</dd></div>
        <div><dt>Stack</dt><dd class="pg-mono">${p.stack.map(esc).join(', ')}</dd></div>
        <div><dt>Source</dt><dd><a href="${p.repo}" target="_blank" rel="noopener">${esc(p.repo.replace(/^https?:\/\/(www\.)?/, ''))}</a></dd></div>
      </dl>
      ${p.description.map((d, i) => `<p class="${i ? 'pg-more' : ''}">${esc(d)}</p>`).join('')}
      <ul class="pg-list pg-more">${p.highlights.filter((h) => !same(h, p.headline)).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    </div>
    <div class="pg-art">${art(p)}</div>
  </article>`;

function markup() {
  const [degree, school] = profile.education.split(' — ');
  const ghLink = profile.links.find((l) => /github\.com/i.test(l.href));
  // email first, then LinkedIn, then code
  const rank = (l: { href: string }) => (l.href.startsWith('mailto:') ? 0 : /linkedin/i.test(l.href) ? 1 : 2);
  const contacts = [...profile.links].sort((a, b) => rank(a) - rank(b));
  return `
  <header class="pg-bar">
    <a class="pg-mark" href="#about">${esc(profile.name)}</a>
    <nav aria-label="Sections">
      <a href="#work">Work</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
      ${ghLink ? `<a href="${ghLink.href}" target="_blank" rel="noopener">${esc(ghLink.label)}</a>` : ''}
      <span class="pg-view" role="group" aria-label="Level of detail">
        <button type="button" data-view="full" aria-pressed="true">Full</button><button type="button" data-view="compact" aria-pressed="false">Compact</button>
      </span>
      <button type="button" class="pg-desk" data-desk>Back to the desk</button>
    </nav>
    <i class="pg-progress" aria-hidden="true"></i>
  </header>

  <div class="pg-wrap">
    <p class="pg-notice">The 3D desk isn’t available in this browser, so this is the plain version of the same CV.</p>

    <section id="about" class="pg-hero">
      <h1>${esc(profile.name)}</h1>
      <div class="pg-hero-row">
        <div>
          <p class="pg-role">${esc(sentence(plain(profile.role)))}</p>
          <p class="pg-lead">${esc(profile.summary)}</p>
        </div>
        <dl class="pg-spec pg-facts">
          <div><dt>Based in</dt><dd>${esc(profile.location)}</dd></div>
          <div><dt>Education</dt><dd>${esc(degree)}${school ? `, ${esc(school)}` : ''}</dd></div>
          <div><dt>Languages</dt><dd class="pg-mono">${(profile.skills.Languages ?? []).map(esc).join(', ')}</dd></div>
          ${contacts.map((l) => `<div><dt>${esc(l.label)}</dt><dd><a href="${l.href}"${extAttrs(l.href)}>${esc(displayHref(l.href))}</a></dd></div>`).join('')}
        </dl>
      </div>
    </section>

    <section id="work" class="pg-section">
      <h2>Work <small>${projects.length} projects</small></h2>
      <div class="pg-index">
        ${projects.map((p) => `<a href="#p-${esc(p.id)}"><b>${esc(p.title)}</b><span>${esc(p.tagline)}</span><time>${esc(p.year)}</time></a>`).join('')}
      </div>
      ${projects.map(project).join('')}
    </section>

    <section id="skills" class="pg-section">
      <h2>Skills</h2>
      <div class="pg-skills">
        ${Object.entries(profile.skills)
          .map(([k, v]) => `<div><h3>${esc(k)}</h3><ul>${v.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`)
          .join('')}
      </div>
    </section>

    <section id="contact" class="pg-section pg-contact">
      <h2>Contact</h2>
      ${contacts.map((l) => `<a class="pg-big" href="${l.href}"${extAttrs(l.href)}>${esc(displayHref(l.href))}</a>`).join('')}
      <p>All the code above is on GitHub. <button type="button" class="pg-link" data-print>Save this page as a PDF</button></p>
    </section>

    <footer class="pg-foot">
      <p>The desk is built with Three.js. Wood texture and HDRI from <a href="https://polyhaven.com" target="_blank" rel="noopener">Poly Haven</a> (CC0).</p>
    </footer>
  </div>`;
}

export function initPage() {
  const root = document.querySelector<HTMLElement>('#page')!;
  root.innerHTML = markup();

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-desk]')) scrollTo({ top: 0, behavior: smooth() });
    if (t.closest('[data-print]')) print();
    const v = t.closest<HTMLElement>('[data-view]');
    if (v) {
      root.classList.toggle('compact', v.dataset.view === 'compact');
      root.querySelectorAll<HTMLElement>('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b === v)));
    }
  });
  document.querySelector('#readcue')?.addEventListener('click', () => document.querySelector('#about')?.scrollIntoView({ behavior: smooth() }));

  // the annealing demo only runs while it is on screen
  const sa = root.querySelector<HTMLCanvasElement>('#sa');
  if (sa) {
    const run = mountAnnealing(sa, !reduced);
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => run.setActive(e.isIntersecting), { threshold: 0.15 }).observe(sa);
    else run.setActive(true);
  }

  // when the page has covered the desk completely the 3D scene stops rendering
  const hero = document.querySelector('#hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => (view.hero = e.isIntersecting)).observe(hero);
  }
  // the desk dims as the page slides over it; the bar shows how far through the page you are
  let queued = false;
  addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const el = document.documentElement;
        el.style.setProperty('--cover', String(Math.min(1, scrollY / (innerHeight * 0.85))));
        el.classList.toggle('reading', scrollY > 40);
        const span = el.scrollHeight - innerHeight - innerHeight * 0.9;
        el.style.setProperty('--read', String(Math.max(0, Math.min(1, (scrollY - innerHeight * 0.9) / Math.max(1, span)))));
      });
    },
    { passive: true },
  );
}
