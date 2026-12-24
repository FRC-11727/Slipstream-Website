import { communityEvents } from '../data.mjs';
import { impactHero, impactRows } from '../impact.mjs';
import { btn, sectionHead } from '../layout.mjs';

const body = `
${impactHero('Community', 'We bring robotics beyond the workshop and into our community')}

<section class="sec sec--mist" id="community">
  <div class="wrap">
    ${sectionHead({ label: 'Community events', title: 'Out in Bothell' })}
    ${impactRows(communityEvents)}
  </div>
</section>

<section class="sec">
  <div class="wrap center">
    <h2 class="shead__title" data-split>Want us at your event?</h2>
    <p class="lede narrow" data-reveal>We will bring a robot and the people who built it.</p>
    <div class="row" data-reveal>${btn('Contact us', 'contact.html')}</div>
  </div>
</section>
`;

export default {
  title: 'Community events',
  description: 'Meet FRC Team 11727 SlipStream at community events and hands-on robotics demos in Bothell.',
  body,
};
