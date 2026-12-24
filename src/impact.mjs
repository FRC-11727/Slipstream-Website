import { pageHero } from './layout.mjs';

export const impactHero = (title, lead) =>
  pageHero({ sector: title, crumbs: ['<a href="impact.html">Impact</a>'], title, lead });

export const impactRows = (list) =>
  `<div class="irows">${list
    .map(
      (e, i) => `<article class="irow${i % 2 ? ' irow--flip' : ''}" id="${e.id}">
      <div class="irow__img" data-reveal="clip">${
        e.img ? `<img src="img/photos/${e.img}" alt="SlipStream at ${e.name}" loading="lazy">` : `<div class="ecard__blank" aria-hidden="true"><span>Photos coming soon</span></div>`
      }</div>
      <div class="irow__txt" data-reveal>
        <p class="tag">${e.tag}</p>
        <h3>${e.name}</h3>
        <p>${e.body}</p>
      </div>
    </article>`
    )
    .join('')}</div>`;
