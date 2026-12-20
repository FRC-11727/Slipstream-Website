import { tiers, links } from '../data.mjs';
import { btn, pageHero, sectionHead, sponsorLogo } from '../layout.mjs';

const body = `
${pageHero({
  sector: 'Our sponsors',
  crumbs: ['<a href="sponsors.html">Sponsors</a>'],
  title: 'Thank you<br> to our sponsors',
  lead: 'A rookie team is a bet. These are the people who made it.',
})}

<section class="sec">
  <div class="wrap narrow-wrap">
    <p class="lede" data-reveal>Running a successful robotics team is an expensive endeavor, but the impact it creates is worth the investment.</p>
    <p data-reveal>Sponsorship helps us build competitive robots, purchase tools and materials, and fund travel to competitions, providing hands-on STEM opportunities for students who are passionate about engineering, innovation, and teamwork.</p>
  </div>
</section>

<section class="grid-sec">
  <div class="wrap">
    ${sectionHead({ no: '01', label: 'The starting grid', title: 'Who is on the grid' })}
    <ol class="tiers">
      ${tiers
        .map(
          (t, i) => `<li class="tier tier--${i}${t.sponsors.length ? '' : ' tier--open'}" data-reveal>
        <div class="tier__head">
          <span class="tier__pos">P${i + 1}</span>
          <h3>${t.name}</h3>
          <span class="tier__amt">${t.amount}</span>
        </div>
        <div class="tier__slots">
          ${
            t.sponsors.length
              ? t.sponsors.map((s) => sponsorLogo(s, 'scard')).join('')
              : `<a class="scard scard--open" href="sponsor-us.html"><span>Put your brand on the grid</span><b>Sponsor us →</b></a>`
          }
        </div>
      </li>`
        )
        .join('')}
    </ol>
  </div>
</section>

<section class="band band--purple">
  <div class="band__checker" aria-hidden="true"></div>
  <div class="wrap">
    ${sectionHead({ title: 'Join the SlipStream grid', light: true })}
    <p class="lede narrow" data-reveal>Choose how you support our students. Your sponsorship can fund robot parts, equip our workshop, or help the team travel to competitions.</p>
    <div class="row" data-reveal>
      ${btn('Sponsor us', 'sponsor-us.html', { kind: 'light' })}
      ${btn('Donate', links.donate, { kind: 'ghost', external: true })}
    </div>
  </div>
</section>
`;

export default {
  title: 'Our sponsors',
  description:
    'The sponsors who back FRC Team 11727 SlipStream: Apple, Argosy Foundation, Boeing, Fluke, The Home Depot, Banner Bank, Triton Homes, Best in Class, HEMA Real Estate, State Farm - Rocio Luna-Culotti, Safeway and Fey & Grey Orthodontics.',
  body,
};
