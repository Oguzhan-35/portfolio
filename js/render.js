/* RENDER — turns js/data/*.js into DOM.
   ?v= keeps returning visitors from mixing cached and new modules. */

import { profile } from './data/profile.js?v=2';
import { skills } from './data/skills.js?v=2';
import { projects, heroChart } from './data/projects.js?v=2';
import { websites } from './data/websites.js?v=2';
import { resume } from './data/resume.js?v=2';

const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));

const mount = (id, html) => {
  const node = document.getElementById(id);
  if (node) node.innerHTML = html;
};

const external = (href, label) =>
  `<a class="link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a>`;

const shot = (site) =>
  `<img src="${esc(site.image)}" alt="${esc(site.name)} home page" width="1400" height="726" loading="lazy" decoding="async">`;

/* CHARTS
   Drawn with SVG attributes, not inline styles: the CSP allows no
   'unsafe-inline'. Positions are percentages without a viewBox, so the
   marks stretch with the column while text keeps its CSS size.
   Every scale starts at zero. */

/* Columns, with the value above each bar. MAX leaves room for the numbers. */
const MAX = 60;
function barChart({ title, note, bars, highlight, project }) {
  const gap = 1;   // %, the same gap as .chart__names
  const width = (100 - gap * (bars.length - 1)) / bars.length;
  const cols = bars.map(([name, value], i) => {
    const on = highlight.includes(name) ? ' is-on' : '';
    const x = i * (width + gap);
    const height = (value / MAX) * 100;
    const top = 100 - height;
    return `
      <rect class="chart__bar${on}" x="${x}%" y="${top}%" width="${width}%" height="${height}%"/>
      <text class="chart__value${on}" x="${x + width / 2}%" y="${top}%" dy="-0.45em">${Math.round(value)}</text>`;
  }).join('');
  const names = bars.map(([name]) =>
    `<span${highlight.includes(name) ? ' class="is-on"' : ''}>${esc(name)}</span>`).join('');
  const label = `${title}: ${bars.map(([d, v]) => `${d} ${Math.round(v)}`).join(', ')}. ${note}.`;
  return `
    <button class="chart" type="button" data-detail="project" data-id="${esc(project)}"
            aria-haspopup="dialog" aria-label="${esc(label)}">
      <span class="chart__title">${esc(title)}</span>
      <svg class="chart__plot" aria-hidden="true">${cols}<line class="axis" x1="0" x2="100%" y1="100%" y2="100%"/></svg>
      <span class="chart__names">${names}</span>
      <span class="chart__note">${esc(note)}</span>
    </button>`;
}

const reading = ([label, value], on) => `
  <span class="reading${on ? ' is-on' : ''}">
    <span class="reading__value">${value}%</span>
    <span class="reading__label">${esc(label)}</span>
  </span>`;

/* Two rates, counted out: one dot in a hundred is one percent. */
function countFigure(bars) {
  const dots = (from, to) => {
    let d = '';
    for (let i = from; i < to; i += 1) d += `M${(i % 10) * 10 + 5} ${95 - Math.floor(i / 10) * 10}h0`;
    return d;
  };
  return `<span class="count">${bars.map((bar, i) => `
    <span class="count__item">
      <svg viewBox="1.5 1.5 97 97" aria-hidden="true"><path class="dots" d="${dots(bar[1], 100)}"/><path class="dots ${i ? 'is-on' : 'is-off'}" d="${dots(0, bar[1])}"/></svg>
      ${reading(bar, i)}
    </span>`).join('')}</span>`;
}

/* The same group as a share of two totals. Full width is 100%. */
function shareFigure(bars) {
  const [a, b] = bars.map((bar) => bar[1]);
  return `<span class="share">
    ${reading(bars[0])}
    <svg class="share__plot" aria-hidden="true">
      <rect class="track" y="0" width="100%" height="14"/><rect class="bar" y="0" width="${a}%" height="14"/>
      <svg y="16" width="100%" height="44" viewBox="0 0 100 10" preserveAspectRatio="none"><path class="share__link" d="M0 0H${a}L${b} 10H0Z"/></svg>
      <rect class="track" y="62" width="100%" height="14"/><rect class="bar is-on" y="62" width="${b}%" height="14"/>
    </svg>
    ${reading(bars[1], true)}
  </span>`;
}

/* A drop between two states, measured from the zero line. */
function dropFigure(bars) {
  const max = Math.max(...bars.map((bar) => bar[1]));
  const [ya, yb] = bars.map((bar) => `${100 - (bar[1] / max) * 100}%`);
  return `<span class="drop">
    <svg class="drop__plot" aria-hidden="true">
      <line class="drop__line" x1="0" y1="${ya}" x2="100%" y2="${yb}"/>
      <line class="drop__stem" x1="0" x2="0" y1="${ya}" y2="100%"/>
      <line class="drop__stem is-on" x1="100%" x2="100%" y1="${yb}" y2="100%"/>
      <circle class="drop__dot" cx="0" cy="${ya}" r="5"/><circle class="drop__dot is-on" cx="100%" cy="${yb}" r="5"/>
      <text class="drop__value" x="0" y="${ya}" dx="-5" dy="-0.55em">${bars[0][1]}%</text>
      <text class="drop__value is-on" x="100%" y="${yb}" dx="5" dy="-0.55em">${bars[1][1]}%</text>
    </svg>
    <span class="drop__labels"><span>${esc(bars[0][0])}</span><span class="is-on">${esc(bars[1][0])}</span></span>
  </span>`;
}

/* The form follows the comparison, so no two projects look alike. */
const figures = {
  'zomato-restaurant-analysis': countFigure,
  'support-desk-sla-analysis': shareFigure,
  'ba-portfolio-retail-analysis': dropFigure,
};
const figure = (p) => (figures[p.id] || shareFigure)(p.bars);

export function renderHero() {
  mount('hero-content', `
    <h1>${profile.headline.map((line) => `<span>${esc(line)}</span>`).join(' ')}</h1>
    <p class="hero__intro"><strong>${esc(profile.name)}</strong>${esc(profile.lead)}</p>
    <ul class="hero__tools">${profile.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    <a class="btn" href="${esc(profile.cvFile)}" download>Download my CV (PDF)</a>
  `);
  mount('hero-chart', barChart(heroChart));
}

export function renderWork() {
  mount('evidence', resume.evidence.map(([what, where]) => `
    <li class="fact reveal"><strong>${esc(what)}</strong><span>${esc(where)}</span></li>`).join(''));

  mount('projects-list', projects.map((p, i) => `
    <button class="study${i ? '' : ' study--lead'} reveal" type="button"
            data-detail="project" data-id="${esc(p.id)}" aria-haspopup="dialog"
            aria-label="${esc(`${p.title}. ${p.summary} ${p.bars.map(([l, v]) => `${l} ${v}%`).join('. ')}.`)}">
      <span class="study__text">
        <span class="study__title">${esc(p.title)}</span>
        <span class="study__summary">${esc(p.summary)}</span>
      </span>
      ${figure(p)}
    </button>`).join(''));

  mount('sites-list', websites.map((s) => `
    <button class="site reveal" type="button"
            data-detail="website" data-id="${esc(s.id)}" aria-haspopup="dialog">
      <span class="site__name">${esc(s.name)}</span>
      <span class="site__summary">${esc(s.summary)}</span>
    </button>`).join(''));
}

const entry = (e) => `
  <li class="entry">
    <h3>${esc(e.role || e.degree)}</h3>
    <p>${esc(e.org)}</p>
    <p class="entry__period">${esc(e.period)}</p>
    ${e.details.map((d) => `<p>${esc(d)}</p>`).join('')}
  </li>`;

export function renderAbout() {
  mount('about-body', `<ul class="entries reveal">${[...resume.experience, ...resume.education].map(entry).join('')}</ul>`);
  mount('about-skills', `
    <dl class="skills reveal">
      ${skills.map((g) => `<div><dt>${esc(g.label)}</dt><dd>${esc(g.items.join(', '))}</dd></div>`).join('')}
    </dl>
  `);
}

export function renderContact() {
  mount('contact-body', `
    <a class="contact__mail" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
  `);
  mount('footer', `
    <p>© ${new Date().getFullYear()} ${esc(profile.name)}</p>
    <p class="footer__links">
      ${external(profile.linkedin, 'LinkedIn')}
      ${external(profile.github, 'GitHub')}
      <a class="link" href="book/">3D book</a>
    </p>
  `);
  mount('mobile-socials', external(profile.linkedin, 'LinkedIn') + external(profile.github, 'GitHub'));
}

/* Detail dialog, shared by projects and websites. */
export function detailMarkup(kind, id) {
  const item = (kind === 'project' ? projects : websites).find((x) => x.id === id);
  if (!item) return null;
  return `
    ${item.image ? `<div class="modal__media">${shot(item)}</div>` : ''}
    <div class="modal__body">
      <h2 id="modal-title">${esc(item.name || item.title)}</h2>
      <p class="modal__meta">${esc(item.technologies.join(', '))}</p>
      <p>${esc(item.summary)}</p>
      <ul class="bullets">${item.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <p class="modal__actions">
        ${item.url ? external(item.url, 'Website') : ''}
        ${item.github ? external(item.github, 'GitHub') : ''}
      </p>
    </div>`;
}
