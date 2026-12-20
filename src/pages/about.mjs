import { team } from '../data.mjs';
import { btn, pageHero, sectionHead, icon, valuesSection } from '../layout.mjs';

const body = `
${pageHero({
  sector: 'About us',
  title: 'Who we are',
  lead: `FRC Team ${team.number}, SlipStream. Founded in ${team.founded} at ${team.school} in Bothell, Washington.`,
})}

<section class="sec">
  <div class="wrap split">
    <div>
      ${sectionHead({ no: '01', label: 'SlipStream intro', title: 'We move faster <em>together.</em>' })}
      <p class="lede" data-reveal>Our team brings the concept of slipstreams to life, proving that we move faster when we move together. Inspired by a physics principle, our FRC philosophy centers on collaboration with others.</p>
      <p data-reveal>With mentorship, teamwork, learning, and building, we create momentum that extends beyond robotics into our local community, empowering others in STEM to become inventors, engineers, and leaders.</p>
      <p data-reveal>By constantly improving ourselves and our peers, we are turning setbacks into speed. Though we are currently rookies learning from the drafts of those before us, our goal is to become the leaders who clear the path ahead and help others around us.</p>
    </div>
    <figure class="frame" data-reveal="clip">
      <img src="img/photos/team-blockparty.jpg" alt="The SlipStream team gathered around their robot at PNW Block Party" loading="lazy">
      <figcaption>The team with Venturi at PNW Block Party</figcaption>
    </figure>
  </div>
</section>

<section class="band band--purple" id="mission">
  <div class="band__checker" aria-hidden="true"></div>
  <div class="wrap">
    <p class="kicker kicker--light">Our mission</p>
    <blockquote class="band__q" data-split>Build a lasting foundation for engineering and leadership <em>from the ground up,</em> proving that a dedicated team can accelerate from a blank workshop to a competitive force through collaboration and hard work.</blockquote>
  </div>
</section>

<section class="sec">
  <div class="wrap split split--flip">
    <figure class="frame" data-reveal="clip">
      <img src="img/photos/shop-2.jpg" alt="Students working on electronics and laptops around a workshop table" loading="lazy">
      <figcaption>Build night in the workshop</figcaption>
    </figure>
    <div>
      ${sectionHead({ no: '03', label: 'What is a slipstream?', title: 'The science behind our name' })}
      <p class="lede" data-reveal>In Formula 1, a slipstream occurs when one car follows another through the air, reducing aerodynamic drag and allowing the trailing car to gain speed.</p>
      <p data-reveal>At SlipStream, we believe the same principle applies to learning. When we share knowledge, mentor one another, and build on each other’s experiences, we reduce barriers and accelerate together.</p>
      <p data-reveal><strong>Our name represents more than speed. It represents collective progress.</strong></p>
      <ul class="keys" data-reveal>
        <li><span class="dot dot--orange"></span><b>Orange</b> &mdash; Energy, creativity, and leadership.</li>
        <li><span class="dot dot--teal"></span><b>Cyan</b> &mdash; Technology, precision, and innovation.</li>
        <li><span class="dot dot--purple"></span><b>Purple</b> &mdash; Ambition, unity, and excellence.</li>
      </ul>
    </div>
  </div>
</section>

${valuesSection}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ no: '05', label: 'Keep going', title: 'See the rest of the lap' })}
    <div class="jump">
      ${[
        ['Off-season events', 'Three events in our first fall.', 'events.html'],
        ['Our robots', 'Venturi and Swerve Drive.', 'robots.html'],
        ['Team structure', 'Six subteams, one draft.', 'team.html'],
      ]
        .map(
          ([t, d, h], i) => `<a class="jump__item" href="${h}" data-reveal style="--d:${i * 0.06}s"><h3>${t}</h3><p>${d}</p>${icon.arrow}</a>`
        )
        .join('')}
    </div>
    <div class="center" data-reveal>${btn('Join the team', 'join.html')}</div>
  </div>
</section>
`;

export default {
  title: 'About us',
  description:
    'Meet SlipStream, FRC Team 11727 from North Creek High School. Our story, our mission and the values that drive a rookie robotics team.',
  body,
};
