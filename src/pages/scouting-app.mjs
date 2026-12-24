import { impactHero } from '../impact.mjs';
import { sectionHead } from '../layout.mjs';

const body = `
${impactHero('Scouting app', 'Helping teams study robot movements from match video')}

<section class="sec" id="scouting">
  <div class="wrap split">
    <div>
      ${sectionHead({ label: 'FRC Scouting · Prototype Stage', title: 'A Scouting App That Watches the Match for You' })}
      <p class="lede" data-reveal>Competing in three off-season events showed us how critical accurate scouting is to match strategy and how challenging it can be to collect data manually.</p>
      <p data-reveal>Scouts must follow fast-moving robots and capture key details in real time. Missing a match can mean losing valuable insights.</p>
      <p data-reveal>To address this challenge, our team is developing an app that turns match footage into scouting data. Scouts will be able to record a match or upload an existing video, making it possible to analyze matches even after they have ended.</p>
    </div>
    <div class="plan" data-reveal>
      <p class="tag tag--teal">Prototype Status</p>
      <p>Our prototype was tested using footage from a 2026 FIRST Championship finals match. It can already track most robot movements across the field, providing a foundation for automated scouting.</p>
      <h3>What’s Next</h3>
      <ol>
        <li><span><strong>Improved Robot Tracking</strong><br>Distinguish between robots more accurately, even when their paths overlap.</span></li>
        <li><span><strong>Scout Annotations</strong><br>Allow scouts to add observations and insights alongside automatically collected data.</span></li>
        <li><span><strong>No Additional Hardware</strong><br>Run on devices teams already use at competitions, without requiring additional purchases.</span></li>
        <li><span><strong>Offline Functionality</strong><br>Enable scouting and match analysis without relying on Wi-Fi.</span></li>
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
