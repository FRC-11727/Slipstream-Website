import { resourceCategories } from '../data.mjs';
import { esc, ext, icon, pageHero } from '../layout.mjs';

const previewLimit = 4;
const number = (i) => String(i + 1).padStart(2, '0');

const row = ([name, note, url, internal], i) => {
  const no = `<span class="rrow__no">${number(i)}</span>`;
  const txt = `<span class="rrow__txt"><b>${esc(name)}</b><small>${esc(note)}</small></span>`;
  if (!url) return `<li><span class="rrow is-soon">${no}${txt}<em>Coming soon</em></span></li>`;
  return `<li><a class="rrow" ${internal ? `href="${esc(url)}"` : ext(url)}>${no}${txt}${internal ? icon.arrow : icon.out}</a></li>`;
};

const card = ({ title, subtitle, items }, i) => {
  const rows = items.map(row);
  const more = rows.length > previewLimit
    ? `<details class="rcard__more">
        <summary><span>View all (${rows.length})</span><span>Show less</span>${icon.caret}</summary>
        <ul>${rows.slice(previewLimit).join('')}</ul>
      </details>`
    : '';
  return `<article class="rcard" data-reveal>
    <h2><span>${number(i)}</span>${esc(title)}</h2>
    <p>${esc(subtitle)}</p>
    <ul class="rlist">${rows.slice(0, previewLimit).join('')}</ul>
    ${more}
  </article>`;
};

const body = `
${pageHero({
  sector: 'Documentation',
  crumbs: ['<a href="resources.html">Resources</a>'],
  title: 'Documentation',
  lead: 'Shared acceleration of knowledge. What we learn, we publish',
})}

<section class="sec sec--mist">
  <div class="wrap rcols">
    ${resourceCategories.map(card).join('')}
  </div>
</section>

<section class="band band--purple">
  <div class="band__checker" aria-hidden="true"></div>
  <div class="wrap">
    <p class="kicker kicker--light"><b>Why this page exists</b></p>
    <blockquote class="band__q" data-split>Just as slipstreaming reduces resistance, sharing knowledge clears the path for others. We turn our experiences, challenges, and discoveries into resources that help everyone move forward.</blockquote>
  </div>
</section>
`;

export default {
  title: 'Documentation',
  description:
    'Documentation and common links from FRC Team 11727 SlipStream: brand guidelines, technical binder, handbook, GitHub and more.',
  body,
};
