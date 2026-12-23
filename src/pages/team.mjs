import { subteams } from '../data.mjs';
import { btn, esc, pageHero, sectionHead } from '../layout.mjs';

const body = `
${pageHero({
  sector: 'Team structure',
  crumbs: ['<a href="about.html">About</a>'],
  title: 'Team structure',
  lead: 'Six subteams that draft off each other so nobody builds a robot alone',
})}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ no: '01', label: 'Subteams', title: 'Six lanes, one direction' })}
    <p class="lede narrow" data-reveal>Every voice matters in design, strategy, and decision-making. Each student picks a home subteam and is encouraged to learn from the others.</p>
    <ul class="lanes">
      ${subteams
        .map(
          (s, i) => `<li class="lane" data-reveal style="--d:${i * 0.06}s">
        <span class="lane__no">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.body)}</p>
        <i class="lane__bar" aria-hidden="true"></i>
      </li>`
        )
        .join('')}
    </ul>
    <section class="lane-roles" aria-labelledby="lane-roles-title">
      <h3 class="lane-roles__title" id="lane-roles-title">Where the Lanes Meet</h3>
      <ul class="lane-roles__grid">
        <li>
          <h4>Strategy &amp; Scouting</h4>
          <p>Studies matches and plans how we play.</p>
        </li>
        <li>
          <h4>Drive Team</h4>
          <p>Runs the robot on the field.</p>
        </li>
        <li>
          <h4>Pit Crew</h4>
          <p>Designs, builds, and runs our competition pit.</p>
        </li>
        <li>
          <h4>Safety &amp; Inventory</h4>
          <p>Keeps people safe and parts ready.</p>
        </li>
      </ul>
    </section>
  </div>
</section>

<section class="sec sec--mist">
  <div class="wrap split">
    <div>
      ${sectionHead({ no: '02', label: 'How we work', title: 'Lift as we climb' })}
      <p class="lede" data-reveal>True growth happens together, by collaborating and learning from each other.</p>
      <p data-reveal>Our coaches and mentors make that possible. They give their time to share real-world experience, teach new skills, keep us safe, and ask the questions that help us find our own answers. They guide; students do the work, make the calls, and own the results.</p>
      <p data-reveal>We hold each other accountable and support each other, so we accelerate as a team. We celebrate results together, and we value the mistakes that taught us how to improve and iterate.</p>
      <div class="row" data-reveal>${btn('Join as a student', 'join.html')}${btn('Join as a mentor', 'join.html#mentors', { kind: 'line' })}</div>
    </div>
    <figure class="frame" data-reveal="clip">
      <img src="img/photos/coaches.png" alt="Two SlipStream coaches standing at the front of a classroom" loading="lazy">
      <figcaption>SlipStream coaches</figcaption>
    </figure>
  </div>
</section>
`;

export default {
  title: 'Team structure',
  description: 'How FRC Team 11727 SlipStream is organized: Hardware, Design, Programming, Business, Media, and Outreach.',
  body,
};
