import { communityEvents, districtEvents } from '../data.mjs';
import { impactHero } from '../impact.mjs';
import { sectionHead } from '../layout.mjs';

const body = `
${impactHero('Mentorship', 'Helping younger students learn to code, design, and build')}

<section class="sec sec--mist" id="fll-mentorship">
  <div class="wrap narrow-wrap">
    ${sectionHead({ label: 'FIRST LEGO League', title: 'FLL mentorship' })}
    <p class="lede" data-reveal>We mentor FIRST LEGO League teams, helping younger students plan missions, code their robots, and practice for judging. We teach them the same loop we live by: test, fail, improve.</p>
  </div>
</section>

<section class="sec" id="cad-workshop">
  <div class="wrap split">
    <div>
      ${sectionHead({ label: 'Computer-aided design', title: 'CAD workshop' })}
      <p class="lede" data-reveal>In our hands-on workshop, elementary and middle school students learned to sketch, shape, and assemble parts in CAD. It was their first step from an idea to a real design.</p>
    </div>
    <figure class="frame" data-reveal="clip">
      <img src="img/photos/cad-workshop.png" alt="SlipStream students beside two monitors displaying their CAD workshop slides" loading="lazy">
    </figure>
  </div>
</section>
`;

export default {
  title: 'Mentorship',
  description: 'SlipStream mentors FIRST LEGO League teams and teaches younger students 3D design through hands-on CAD workshops.',
  // Keep bookmarks to sections that moved off the original Impact page.
  head: `<script>
    function redirectImpactSection() {
      if (location.hash === '#scouting') location.replace('scouting-app.html#scouting');
      if (${JSON.stringify(['#community', ...communityEvents.map((e) => '#' + e.id)])}.includes(location.hash))
        location.replace('community.html' + location.hash);
      if (${JSON.stringify(['#nsd', ...districtEvents.map((e) => '#' + e.id)])}.includes(location.hash))
        location.replace('school-events.html' + location.hash);
    }
    addEventListener('hashchange', redirectImpactSection);
    redirectImpactSection();
  </script>`,
  body,
};
