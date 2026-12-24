import { team, missionStatement } from '../data.mjs';
import { btn, pageHero, sectionHead, icon, valuesSection } from '../layout.mjs';

const body = `
${pageHero({
  sector: 'About us',
  title: 'Who we are',
  lead: `FRC Team ${team.number}, SlipStream. Founded in ${team.founded} at ${team.school} in Bothell, Washington`,
})}

<section class="sec">
  <div class="wrap split">
    <div>
      ${sectionHead({ no: '01', label: 'SlipStream intro', title: 'We move faster <em>together</em>' })}
      <p class="lede" data-reveal>Our team brings the concept of slipstreams to life, proving that we move faster when we move together. Inspired by a physics principle, our team philosophy centers on collaboration with others.</p>
      <p data-reveal>Through mentorship, teamwork, learning, and building, we create momentum that extends beyond robotics into our local community, empowering others in STEM to become inventors, engineers, and leaders.</p>
      <p data-reveal>By constantly improving ourselves and our peers, we are turning setbacks into speed. Though we are currently rookies learning from the drafts of those before us, our goal is to become the leaders who clear the path ahead and help others around us.</p>
    </div>
    <figure class="frame" data-reveal="clip">
      <img src="img/photos/team/team-blockparty.jpg" alt="The SlipStream team gathered around their robot at PNW Block Party" loading="lazy">
      <figcaption>The team with Venturi at PNW Block Party</figcaption>
    </figure>
  </div>
</section>

<section class="band band--purple" id="mission">
  <div class="band__checker" aria-hidden="true"></div>
  <div class="wrap">
    <p class="kicker kicker--light">Our mission</p>
    <blockquote class="band__q" data-split>${missionStatement}</blockquote>
  </div>
</section>

<section class="sec">
  <div class="wrap split split--flip">
    <figure class="frame" data-reveal="clip">
      <img src="img/photos/shop/shop-2.jpg" alt="Students working on electronics and laptops around a workshop table" loading="lazy">
      <figcaption>Build night in the workshop</figcaption>
    </figure>
    <div>
      ${sectionHead({ no: '03', label: 'What is a slipstream?', title: 'A Name Built on Teamwork' })}
      <p class="lede" data-reveal>In a slipstream, the leader makes the path easier for everyone behind. That’s why we chose the name SlipStream: when one of us moves forward, we all do. Our colors carry the same idea.</p>
      <ul class="keys" data-reveal>
        <li><span class="dot dot--orange"></span><b>Orange</b> &mdash; The energy, creativity, and leadership to go first</li>
        <li><span class="dot dot--teal"></span><b>Cyan</b> &mdash; The technology, precision, and innovation to go further</li>
        <li><span class="dot dot--purple"></span><b>Purple</b> &mdash; The ambition and unity to go together</li>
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
