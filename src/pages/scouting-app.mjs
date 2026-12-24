import { impactHero } from '../impact.mjs';
import { sectionHead } from '../layout.mjs';

const body = `
${impactHero('Scouting app', 'Helping teams study robot movements from match video')}

<section class="sec sec--mist" id="scouting">
  <div class="wrap split">
    <div>
      ${sectionHead({ label: 'For other teams · In progress', title: 'A scouting app that watches the match for you' })}
      <p class="lede" data-reveal>Because we participated in three off-season competitions, we started to understand how everything worked. One problem a few people on our team ran into was scouting.</p>
      <p data-reveal>Manual scouting is hard. It is difficult to track each robot, and if someone misses a match, they have already missed every detail needed to scout it.</p>
      <p data-reveal>That is why we are designing our own scouting app, where scouts can record the match or upload video of it, and the app then scouts it for them automatically. You can still scout even if you missed the match.</p>
    </div>
    <div class="plan" data-reveal>
      <p class="tag tag--teal">Prototype status</p>
      <p>Our current prototype was run on the 2026 Worlds finals match. Right now it is able to mostly track all robots’ movements on the field.</p>
      <h3>What is next</h3>
      <ol>
        <li>More sophisticated ways to not mix up robots.</li>
        <li>A way for scouts to add their own views and what they saw in the match.</li>
        <li>Make the computing possible at the competition, for teams without extra purchases.</li>
        <li>Works without Wi-Fi.</li>
      </ol>
      <div class="embed embed--video">
        <iframe src="https://drive.google.com/file/d/1pJYfwQGlBgUHWx_Qky2fMTNyTX1TJBpo/preview" title="Scouting app prototype tracking robots in a match" loading="lazy" allow="autoplay" allowfullscreen></iframe>
      </div>
    </div>
  </div>
</section>
`;

export default {
  title: 'Scouting app',
  description: 'Watch SlipStream’s scouting prototype track robots in match footage and see what the team is working on next.',
  body,
};
