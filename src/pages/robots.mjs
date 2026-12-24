import { btn, pageHero, sectionHead } from '../layout.mjs';

const spec = (rows) =>
  `<dl class="spec" data-reveal>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

const body = `
${pageHero({
  sector: 'Our robots',
  crumbs: ['<a href="about.html">About</a>'],
  title: 'Our robots',
  lead: 'One finished, one on the bench, and a rookie-season robot that does not exist yet',
})}

<section class="sec" id="venturi">
  <div class="wrap">
    ${sectionHead({ no: '01', label: '2026 off-season · Used at PNW Block Party', title: 'Meet Venturi' })}
    <div class="split">
      <div>
        <p class="lede" data-reveal>Meet Venturi. We built this robot in three weeks, and it was the first robot we ever built.</p>
        ${spec([
          ['Base', 'Kitbot, modified'],
          ['Drivetrain', 'NEO 1.1 (replaced CIMs)'],
          ['Intake / launcher', 'NEO Vortex (replaced CIM)'],
          ['Added', 'Foldable, retractable net'],
          ['Build time', '3 weeks'],
        ])}
        <p data-reveal>Venturi started as a standard kitbot. Then we made it our own. We replaced the drivetrain's CIM motors with NEO 1.1s, which are lighter and more powerful. We moved the intake and launcher to a NEO Vortex for more speed. Finally, we added a foldable, retractable net on top so fuel stays in the robot at high speed.</p>
      </div>
      <div class="stack">
        <figure class="frame" data-reveal="clip"><img src="img/photos/robots/venturi/venturi-2.jpg" alt="Venturi with red bumpers, lit up outdoors" loading="lazy"><figcaption>Venturi</figcaption></figure>
      </div>
    </div>

    <div class="fixes">
      <h3 class="subhead" data-reveal>What broke, and what we did about it</h3>
      <div class="fixes__grid">
        <article class="fix" data-reveal>
          <p class="tag tag--orange">Problem 01</p>
          <h4>Too Much Compression</h4>
          <p>The path from the hopper to the launcher squeezed the balls too tightly, which made it harder to launch.</p>
          <p class="fix__sol"><b>Fix:</b> We sanded down the metal plates that were causing the squeeze.</p>
          <p class="fix__result"><b>Result:</b> Balls launched more easily.</p>
        </article>
        <article class="fix" data-reveal style="--d:.08s">
          <p class="tag tag--orange">Problem 02</p>
          <h4>The Battery Barely Fit</h4>
          <p>The opening was so tight that putting the battery in was a struggle.</p>
          <p class="fix__sol"><b>Fix:</b> We turned one of the polycarbonate sheets into a flap that opens for the battery.</p>
          <p class="fix__result"><b>Result:</b> Battery swaps became easier.</p>
        </article>
      </div>
    </div>

    <div class="gallery gallery--3" data-gallery>
      ${[
        ['robots/venturi/venturi-1.jpg', 'Top-down view of Venturi showing wiring and hopper'],
        ['robots/venturi/venturi-3.jpg', 'Venturi on grass with its net up'],
        ['events/block-party/bp-pit-2.jpg', 'Venturi being carried at PNW Block Party'],
      ]
        .map(
          ([f, alt], i) =>
            `<button type="button" class="gallery__item" data-reveal="clip" style="--d:${i * 0.05}s" data-full="img/photos/${f}"><img src="img/photos/${f}" alt="${alt}" loading="lazy"></button>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="sec" id="swervie">
  <div class="wrap">
    ${sectionHead({ no: '02', label: '2026 off-season · In progress', title: 'Swerve Drive' })}
    <div class="split split--flip">
      <figure class="frame" data-reveal="clip"><img src="img/photos/robots/swervie/swerve-wiring.jpg" alt="Swerve Drive chassis with four corner modules and exposed wiring across the frame" loading="lazy"><figcaption>Four modules, one frame</figcaption></figure>
      <div>
        <p class="lede" data-reveal>Our first swerve drivetrain.</p>
        <p data-reveal>We assembled the swerve modules, cut tubes, and gathered everything except the motors needed for swerve, including a Pigeon 2.0, CANivore and CANcoders.</p>
        <p data-reveal>Next, we will be ordering eight Kraken X60s while 3D modeling a bellypan in Onshape, so that we can continue assembling as soon as possible.</p>
        <ul class="checks" data-reveal>
          <li class="is-done">Swerve modules assembled</li>
          <li class="is-done">Frame tubes cut</li>
          <li class="is-done">Pigeon 2.0, CANivore, CANcoders</li>
          <li>8 × Kraken X60</li>
          <li>Bellypan (Onshape)</li>
        </ul>
        <div data-reveal>${btn('Help us buy the Krakens', 'sponsor-us.html', { kind: 'line' })}</div>
      </div>
    </div>
    <div class="gallery gallery--3" data-gallery>
      ${['robots/swervie/swervie-1.jpg', 'robots/swervie/swervie-3.jpg', 'robots/swervie/swervie-4.jpg']
        .map(
          (f, i) =>
            `<button type="button" class="gallery__item" data-reveal="clip" style="--d:${i * 0.05}s" data-full="img/photos/${f}"><img src="img/photos/${f}" alt="Swerve Drive chassis during assembly" loading="lazy"></button>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="sec" id="on-season">
  <div class="wrap">
    ${sectionHead({ no: '03', label: 'On-season robots', title: 'Coming soon' })}
    <div class="soon" data-reveal>
      <div class="soon__checker" aria-hidden="true"></div>
      <p><b>2027</b> Our first official season robot starts at kickoff in January. This is where it will live.</p>
    </div>
  </div>
</section>
`;

export default {
  title: 'Our robots',
  description: 'Venturi and Swerve Drive: the robots built by FRC Team 11727 SlipStream in their first off-season.',
  body,
};
