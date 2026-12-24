import { pageHero } from './layout.mjs';

export const impactHero = (title, lead) =>
  pageHero({ sector: title, crumbs: ['<a href="impact.html">Impact</a>'], title, lead });

export function photoGrid(photos) {
  const rows = [];
  for (let i = 0; i < photos.length; i += 2) {
    const items = photos.slice(i, i + 2).map(([file, alt, ratio], j) =>
      `<button type="button" class="gallery__item${ratio ? ' gallery__item--fit' : ''}" data-reveal="clip" style="--d:${(i + j) * 0.05}s;--ratio:${ratio ?? 1}" data-full="img/photos/${file}"><img src="img/photos/${file}" alt="${alt}" loading="lazy"></button>`
    );
    rows.push(`<div class="gallery__pair">${items.join('')}</div>`);
  }
  return `<div class="gallery gallery--2" data-gallery>${rows.join('')}</div>`;
}

export const impactRows = (list, heading = 'h3') =>
  `<div class="irows">${list
    .map(
      (e) => `<article class="irow" id="${e.id}">
      <div class="irow__txt" data-reveal>
        <p class="tag">${e.tag}</p>
        <${heading}>${e.name}</${heading}>
        <p>${e.body}</p>
      </div>
      ${e.photos ? photoGrid(e.photos) : `<div class="irow__img" data-reveal="clip">${
        e.img ? `<img src="img/photos/${e.img}" alt="SlipStream at ${e.name}" loading="lazy">` : `<div class="ecard__blank" aria-hidden="true"><span>Photos coming soon</span></div>`
      }</div>`}
    </article>`
    )
    .join('')}</div>`;
