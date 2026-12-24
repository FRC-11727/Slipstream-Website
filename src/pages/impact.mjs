import { communityEvents, districtEvents } from '../data.mjs';
import { impactHero, photoGrid } from '../impact.mjs';
import { sectionHead } from '../layout.mjs';

const fllPhotos = [
  ['mentorship/fll/fll-3.jpg', 'SlipStream mentors and FLL students running LEGO robot missions on the competition mat'],
  ['mentorship/fll/fll-1.jpg', 'SlipStream mentor helping a young FLL student code a LEGO robot on a tablet beside the competition mat'],
  ['mentorship/fll/fll-2.jpg', 'SlipStream mentor guiding FLL students as they research their innovation project at a computer'],
  ['mentorship/fll/fll-4.jpg', 'FLL innovation project trifold board on pollution and stopping poaching'],
];

const cadPhotos = [
  ['mentorship/cad-workshop/cad-1.jpg', 'Four SlipStream presenters beside the CAD workshop displays', 3 / 2],
  ['mentorship/cad-workshop/cad-3.jpg', 'Students working on laptops during the CAD workshop', 3 / 2],
  ['mentorship/cad-workshop/cad-4.jpg', 'Two monitors showing the SlipStream CAD workshop title slide', 3 / 2],
  ['mentorship/cad-workshop/cad-2.jpg', 'A 3D printer bed with a small container and printed parts', 4 / 3],
];

const body = `
${impactHero('Mentorship', 'Helping younger students learn to code, design, build, and present')}

<section class="sec" id="fll-mentorship">
  <div class="wrap split">
    <div>
      ${sectionHead({ label: 'FIRST LEGO League', title: 'FLL mentorship' })}
      <p class="lede" data-reveal>Three FIRST LEGO League teams at our local YMCA received mentorship from SlipStream as they prepared for competition. Our students guided them through their Innovation Projects, from brainstorming ideas to creating presentation boards, while helping them refine robot designs and troubleshoot code.</p>
    </div>
    ${photoGrid(fllPhotos)}
  </div>
</section>

<section class="sec" id="cad-workshop">
  <div class="wrap split">
    <div>
      ${sectionHead({ label: 'Computer-aided design', title: 'CAD workshop' })}
      <p class="lede" data-reveal>Our Design team introduced students in grades 4–8 to 3D modeling using Onshape. Through live demonstrations and one-on-one guidance, each student created their own 3D dog model and explored original ideas in an engineering design packet. For many, it was their first experience turning an idea into a digital design.</p>
    </div>
    ${photoGrid(cadPhotos)}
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
