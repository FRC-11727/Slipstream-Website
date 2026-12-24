import { pageHero, sectionHead } from '../layout.mjs';

const swatch = (name, hex, cmyk, rgb, cls = '') =>
  `<li class="swatch ${cls}" style="--c:${hex}" data-reveal><button type="button" data-copy="${hex}" aria-label="Copy ${hex}"><span class="swatch__chip"></span><b>${name}</b><code>${hex}</code><small>${rgb}</small><small>${cmyk}</small><em>Copy</em></button></li>`;

const dl = (file, label, bg) =>
  `<a class="dl dl--${bg}" href="img/brand/${file}" download data-reveal="clip"><img src="img/brand/${file}" alt="${label}" loading="lazy"><span>${label}<small>PNG</small></span></a>`;

const body = `
${pageHero({
  sector: 'Brand guidelines',
  crumbs: ['<a href="resources.html">Resources</a>'],
  title: 'Brand guidelines',
  lead: 'The SlipStream Signature',
})}

<section class="sec">
  <div class="wrap">
    ${sectionHead({ title: 'Identity in Motion' })}
    <nav class="pills" aria-label="Brand manual contents">
      <a href="#logo">Logo rationale</a>
      <a href="#donts">Dos and don’ts</a>
      <a href="#naming">Naming guidelines</a>
      <a href="#usage">Logo usage</a>
      <a href="#colour">Brand colors</a>
      <a href="#social">Social media</a>
      <a href="#favicon">Favicon</a>
      <a href="#type">Typography</a>
    </nav>
  </div>
</section>

<section class="sec sec--mist" id="logo">
  <div class="wrap">
    ${sectionHead({ label: 'Logo rationale', title: 'Every part means something' })}
    <div class="split">
      <div class="logo-stage" data-reveal="clip"><img src="img/brand/logo-color-dark.png" alt="SlipStream primary logo" loading="lazy"></div>
      <dl class="rationale" data-reveal>
        <div><dt>Twin S</dt><dd>The two S shapes represent mechanical engineering and software working together. One follows in the slipstream of the other.</dd></div>
        <div><dt>Gears</dt><dd>The circles suggest gears, bearings, and pivot points. Their simple shapes reflect efficient engineering, while the gaps make the rings appear to float.</dd></div>
        <div><dt>Robotic linkage</dt><dd>The connector represents the skills and knowledge we share within our team, with alliance partners, and across the robotics community.</dd></div>
        <div><dt>Speed tails</dt><dd>The trailing lines trace the airflow that gives SlipStream its name. They show how we move forward and learn together.</dd></div>
        <div><dt>Checkered finish</dt><dd>A goal-oriented mindset, whether the goal is a match, a design milestone or a breakthrough.</dd></div>
        <div><dt>Typography</dt><dd>A futuristic feel, with italics for momentum.</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="sec" id="donts">
  <div class="wrap">
    ${sectionHead({ label: 'Logo and naming', title: 'Dos and don’ts' })}
    <div class="rules">
      <article class="rule rule--do" data-reveal>
        <h3>Do</h3>
        <ul>
          <li>Use the full-color logo on white or on brand purple.</li>
          <li>Use the one-color white logo on purple or orange, and the black logo on orange.</li>
          <li>Keep the SlipStream icon together with the team name, always.</li>
          <li>Place the team name and number <b>under</b> the icon.</li>
          <li>Capitalize both S’s in the team name: <b>SlipStream</b>.</li>
        </ul>
      </article>
      <article class="rule rule--dont" data-reveal style="--d:.08s">
        <h3>Don’t</h3>
        <ul>
          <li>Don’t use the icon on its own without the team name.</li>
          <li>Don’t place the name and number side-by-side with the icon.</li>
          <li>Don’t place the team name and number under the <i>FIRST</i> icon.</li>
          <li>Don’t write <s>SlipSTREAM</s>, <s>Slipstream</s> or <s>SLIPStream</s>.</li>
        </ul>
      </article>
    </div>
  </div>
</section>

<section class="sec sec--mist" id="naming">
  <div class="wrap">
    ${sectionHead({ label: 'Naming guidelines', title: 'How to write our name' })}
    <p data-reveal>Always write FRC Team 11727’s name as <b>SlipStream</b>, with both S’s capitalized.</p>
    <dl class="rationale" data-reveal>
      <div><dt>Team name</dt><dd>Use <b>SlipStream</b> as a proper noun. “Welcome to <b>SlipStream</b>, FRC Team 11727.”</dd></div>
      <div><dt>Physics</dt><dd>Use lowercase <b>slipstream</b> for the airflow behind a moving object. “The second cyclist rides in the leader’s <b>slipstream</b>.”</dd></div>
      <div><dt>Action or philosophy</dt><dd>Use lowercase <b>slipstream</b> or <b>slipstreaming</b> for the way we work together. “We <b>slipstream</b> off each other’s ideas to move faster together.”</dd></div>
      <div><dt>Sentence start</dt><dd>Capitalize only the first letter when the concept starts a sentence. “<b>Slipstreaming</b> reduces resistance and accelerates learning.”</dd></div>
    </dl>
  </div>
</section>

<section class="sec" id="usage">
  <div class="wrap">
    ${sectionHead({ label: 'Logo usage', title: 'Approved logos' })}
    <h3 class="subhead" data-reveal>Primary logo</h3>
    <div class="dls">
      ${dl('logo-color-dark.png', 'Full color on white', 'white')}
      ${dl('logo-color-light.png', 'Full color on purple', 'purple')}
      ${dl('logo-white.png', 'White on purple', 'purple')}
      ${dl('logo-black.png', 'Black on orange', 'orange')}
      ${dl('logo-white.png', 'White on orange', 'orange')}
    </div>
    <h3 class="subhead" data-reveal>With team number</h3>
    <div class="dls">
      ${dl('logo-color-dark-number.png', 'Full color on white, 11727', 'white')}
      ${dl('logo-color-light-number.png', 'Full color on purple, 11727', 'purple')}
      ${dl('logo-white-number.png', 'White on purple, 11727', 'purple')}
      ${dl('logo-black-number.png', 'Black on orange, 11727', 'orange')}
      ${dl('logo-white-number.png', 'White on orange, 11727', 'orange')}
    </div>
  </div>
</section>

<section class="sec sec--mist" id="colour">
  <div class="wrap">
    ${sectionHead({ label: 'Brand colors', title: 'The SlipStream effect' })}
    <p class="lede" data-reveal><b>Guided momentum:</b> the energy of <b style="color:var(--orange-ink)">orange</b> meets the precision of <b style="color:var(--teal-ink)">cyan</b>.</p>
    <h3 class="subhead" data-reveal>Primary</h3>
    <ul class="swatches">
      ${swatch('Orange', '#FF6600', 'C0 M60 Y100 K0', 'R255 G102 B0')}
      ${swatch('Cyan', '#00C9DB', 'C71 M0 Y7 K12', 'R0 G201 B219')}
      ${swatch('Purple', '#240099', 'C90 M100 Y0 K0', 'R36 G0 B153')}
    </ul>
    <h3 class="subhead" data-reveal>Secondary</h3>
    <ul class="swatches">
      ${swatch('Black', '#000000', 'C0 M0 Y0 K100', 'R0 G0 B0')}
      ${swatch('White', '#FFFFFF', 'C0 M0 Y0 K0', 'R255 G255 B255', 'swatch--line')}
      ${swatch('Gray', '#E7E6E6', 'C2 M2 Y2 K10', 'R231 G230 B230')}
    </ul>
  </div>
</section>

<section class="sec" id="social">
  <div class="wrap split">
    <div>
      ${sectionHead({ label: 'Social media', title: 'Avatar and team number' })}
      <p class="lede" data-reveal>Use the logo <b>without the team number</b> on a <b>purple background</b> for every profile, including Instagram, X, YouTube, Discord, Facebook, and TikTok.</p>
      <p data-reveal>A number-free logo stays clean, scalable and readable at small sizes. Five-digit team numbers become illegible in circular or square avatars.</p>
      <ul class="checks" data-reveal>
        <li class="is-done"><b>Display name</b> FRC SlipStream - 11727</li>
        <li class="is-done"><b>Bio</b> Full team number within the first line</li>
        <li class="is-done"><b>Post graphics</b> Make 11727 easy to read on match recaps, outreach posts, robot photos, and event announcements.</li>
      </ul>
    </div>
    <div class="avatar-stage" data-reveal="clip">
      <div class="avatar"><img src="img/brand/logo-color-light.png" alt="SlipStream social avatar" loading="lazy"></div>
      <p><b>FRC SlipStream - 11727</b><span>@nchs_frc_11727</span></p>
    </div>
  </div>
</section>

<section class="sec sec--mist" id="favicon">
  <div class="wrap split split--flip">
    <div class="fav-stage" data-reveal="clip">
      <img src="img/brand/favicon-512.png" alt="SlipStream favicon, a single orange S" loading="lazy">
      <div class="fav-tab"><img src="img/brand/favicon-48.png" alt=""><span>SlipStream</span><i>×</i></div>
      <div class="fav-tab"><img src="img/brand/favicon-48.png" alt=""><span>11727</span> Match scoreboard</div>
    </div>
    <div>
      ${sectionHead({ label: 'Favicon', title: 'One S, for small places' })}
      <p class="lede" data-reveal>The single orange S helps people recognize SlipStream in browser tabs, bookmarks, favorites, search results, and on the match scoreboard.</p>
      <p data-reveal>Browser favicons often appear at just 16 × 16 pixels. They can use ICO, PNG, GIF, or SVG files. We use <a href="img/brand/favicon-512.png" download>the orange S in PNG format</a> for this small-scale use, not as a replacement for the full team logo.</p>
    </div>
  </div>
</section>

<section class="sec" id="type">
  <div class="wrap">
    ${sectionHead({ label: 'Typography', title: 'Orbitron and Nunito' })}
    <p data-reveal>Use Orbitron for titles, Nunito Light for body text, <strong>bold</strong> for emphasis, and <em>italics</em> for a shift in tone.</p>
    <div class="types">
      <div class="type" data-reveal><small>Title · Orbitron</small><p class="type__orb">SlipStream</p></div>
      <div class="type" data-reveal><small>Title bold · Orbitron Bold</small><p class="type__orb type__orb--b">SlipStream</p></div>
    </div>
    <div class="types types--body">
      <div class="type" data-reveal><small>Text · Nunito Light</small><p class="type__nun">We are FRC Team 11727, SlipStream, founded in 2026 at North Creek High School in Bothell, Washington.</p></div>
      <div class="type" data-reveal><small>Text · Nunito Light Bold</small><p class="type__nun"><strong>We are FRC Team 11727, SlipStream, founded in 2026 at North Creek High School in Bothell, Washington.</strong></p></div>
      <div class="type" data-reveal><small>Text · Nunito Light Italic</small><p class="type__nun type__nun--i">We are FRC Team 11727, SlipStream, founded in 2026 at North Creek High School in Bothell, Washington.</p></div>
    </div>
  </div>
</section>
`;

export default {
  title: 'Brand guidelines',
  description:
    'SlipStream 11727 brand manual: logo rationale, dos and don’ts, naming, logo downloads, colors, social media, favicon, and typography.',
  body,
};
