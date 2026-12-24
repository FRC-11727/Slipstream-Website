import { districtEvents } from '../data.mjs';
import { impactHero, impactRows } from '../impact.mjs';
import { sectionHead } from '../layout.mjs';

const body = `
${impactHero('School events', 'Introducing students to robotics at North Creek and across the district')}

<section class="sec" id="nsd">
  <div class="wrap">
    ${sectionHead({ label: 'Northshore School District events', title: 'At home in Northshore' })}
    ${impactRows(districtEvents)}
  </div>
</section>
`;

export default {
  title: 'School events',
  description: 'See how SlipStream introduces students to FIRST Robotics at North Creek High School and across Northshore School District.',
  body,
};
