import { btn, pageHero, sectionHead } from '../layout.mjs';

const gallery = (imgs) =>
  `<div class="gallery" data-gallery>${imgs
    .map(
      ([f, alt], i) =>
        `<button type="button" class="gallery__item" data-reveal="clip" style="--d:${i * 0.05}s" data-full="img/photos/${f}"><img src="img/photos/${f}" alt="${alt}" loading="lazy"></button>`
    )
    .join('')}</div>`;

const body = `
${pageHero({
  sector: 'Off-season events',
  crumbs: ['<a href="about.html">About</a>'],
  title: 'Off-season events',
  lead: 'Three events in our first fall. One with our own robot, two in the slipstream of a team that shared its momentum',
})}

<section class="sec">
  <div class="wrap narrow-wrap">
    <p class="lede" data-reveal>Off-season events gave us a head start on our rookie season. At Bordie Blast and Girls Generation, we worked alongside FRC Team 9450, Velocity Raptors, who showed us how a competition day really runs. At PNW Block Party, we ran on our own with our robot, Venturi.</p>
    <p data-reveal>Each event gave our students hands-on practice before build season. We're bringing those lessons to the 2027 starting grid.</p>
    <nav class="pills" data-reveal aria-label="Events on this page">
      <a href="#bordie">Bordie Blast</a><a href="#girls-gen">Girls Gen</a><a href="#block-party">PNW Block Party</a>
    </nav>
  </div>
</section>

<section class="sec event" id="bordie">
  <div class="wrap">
    ${sectionHead({ no: '01', label: 'Hosted by Robototes, 2412', title: 'Bordie Blast' })}
    <div class="split split--flip">
      <figure class="frame" data-reveal="clip">
        <img src="img/photos/events/bordie-blast/bordie-gravi.jpg" alt="Robot 9988 Gravi-T-Rex on its cart" loading="lazy">
        <figcaption>9988 Gravi-T-Rex</figcaption>
      </figure>
      <div>
        <p class="lede" data-reveal>We want to extend our heartfelt gratitude to Team 9450 for welcoming us onto their team.</p>
        <p data-reveal>Competing with their second robot, 9988 Gravi-T-Rex, was an invaluable learning experience for our drive crew. With 9450’s mentorship, technical guidance, and unwavering support, we successfully advanced to the Playoffs as the 4th-seeded alliance.</p>
        <p data-reveal>Thank you, 9450, for exemplifying the spirit of collaboration.</p>
        <p class="note" data-reveal>Search for team <b>9988</b> on The Blue Alliance to see our matches.</p>
      </div>
    </div>
    ${gallery([
      ['events/bordie-blast/bordie-gym.jpg', 'The competition gym packed with teams'],
      ['events/bordie-blast/bordie-9988.jpg', 'Drive team carrying game pieces next to robot 9988'],
      ['events/bordie-blast/bordie-field.jpg', 'The field and scoreboard seen from the queue'],
      ['events/bordie-blast/bordie-stands.jpg', 'Team members seated in the stands'],
      ['events/bordie-blast/bordie-crew.jpg', 'SlipStream members together in the bleachers'],
      ['events/bordie-blast/bordie-pit.jpg', 'Pit area during the event'],
    ])}
  </div>
</section>

<section class="sec event" id="girls-gen">
  <div class="wrap">
    ${sectionHead({ no: '02', label: 'Hosted by Bear Metal, 2046', title: 'Girls Gen' })}
    <div class="split">
      <div>
        <p class="lede" data-reveal>We had the fantastic opportunity to shadow and support Team 9450 during their competition.</p>
        <p data-reveal>Their crew generously integrated us into their match-day workflow, giving us hands-on experience servicing their primary robot in the pits and bringing us field-side during live matches.</p>
        <p data-reveal>We are deeply grateful to 9450 for their mentorship, teamwork, and inspiring example of Gracious Professionalism.</p>
        <p class="note" data-reveal>Search for team <b>9450</b> on The Blue Alliance to see the matches.</p>
      </div>
      <figure class="frame" data-reveal="clip">
        <img src="img/photos/events/girls-gen/gg-9450.jpg" alt="Team 9450's robot on its cart in the pits" loading="lazy">
        <figcaption>Team 9450’s robot in the pits</figcaption>
      </figure>
    </div>
    ${gallery([
      ['events/girls-gen/gg-queue.jpg', 'Teams lined up at the edge of the field'],
      ['events/girls-gen/gg-field.jpg', 'A match in progress seen from the stands'],
      ['events/girls-gen/gg-arena.jpg', 'The arena before matches'],
      ['events/girls-gen/gg-gym.jpg', 'Field and pits in the gym'],
      ['events/girls-gen/gg-score.jpg', 'The match scoreboard'],
      ['events/girls-gen/gg-duo.jpg', 'Two SlipStream members in event shirts'],
    ])}
  </div>
</section>

<section class="sec event" id="block-party">
  <div class="wrap">
    ${sectionHead({ no: '03', label: 'Hosted by 2910 Jack in the Bot', title: 'PNW Block Party' })}
    <div class="split split--flip">
      <figure class="frame" data-reveal="clip">
        <img src="img/photos/team/team-blockparty.jpg" alt="SlipStream team photo on the field carpet with Venturi" loading="lazy">
        <figcaption>Team photo after matches</figcaption>
      </figure>
      <div>
        <p class="lede" data-reveal>Our first robot. Our first competition on our own.</p>
        <p class="lede" data-reveal>Before our rookie season even began, we designed, built, and programmed Venturi, the first robot in SlipStream history. At PNW Block Party, we put it on the field against veteran teams, including world champions.</p>
        <p data-reveal>Our team drove every match, ran the pit, and kept Venturi ready to compete. We left with a clear understanding of how competitions work and a list of improvements to build into our next robot. We're proud of what we built, and grateful to Jack in the Bot for hosting.</p>
        <div class="row" data-reveal>${btn('Meet Venturi', 'robots.html#venturi', { kind: 'line' })}</div>
      </div>
    </div>
    ${gallery([
      ['events/block-party/bp-stands.jpg', 'SlipStream members in the stands holding a team banner'],
      ['events/block-party/bp-pit-1.jpg', 'Team members working on the robot in the pit'],
      ['events/block-party/bp-pit-2.jpg', 'Venturi being carried to the field'],
      ['events/block-party/bp-pit-3.jpg', 'Mentor and students checking the robot in the pit'],
      ['events/block-party/bp-stands-tall.jpg', 'View of the crowd from the stands'],
    ])}
  </div>
</section>

<section class="sec">
  <div class="wrap center">
    <h2 class="shead__title" data-split>Next stop: our rookie season</h2>
    <p class="lede narrow" data-reveal>Kickoff is in January. Everything above was practice for it.</p>
    <div class="row" data-reveal>${btn('Our robots', 'robots.html')}${btn('Support the season', 'sponsor-us.html', { kind: 'line' })}</div>
  </div>
</section>
`;

export default {
  title: 'Off-season events',
  description:
    'SlipStream 11727 at Bordie Blast, Girls Gen and PNW Block Party: our first off-season as a rookie FRC team.',
  body,
};
