// ─────────────────────────────────────────────────────────────
//  SlipStream 11727 — site content
//  Edit this file to update links, sponsors, events and stats.
//  Anything set to null renders as "Coming soon" on the site.
// ─────────────────────────────────────────────────────────────

export const team = {
  name: 'SlipStream',
  number: '11727',
  school: 'North Creek High School',
  street: '3613 191st Place SE',
  city: 'Bothell, WA 98012',
  email: 'slipstreamfrc@gmail.com',
  founded: 2026,
  coords: '47.8244° N  122.1828° W',
  tagline: 'We move faster because we move together.',
  students: 40,
};

export const missionStatement = 'Build a lasting foundation for engineering and leadership, and become the team that <em>clears the path for others</em>.';

export const links = {
  instagram: 'https://www.instagram.com/nchs_frc_11727/',
  youtube: 'https://www.youtube.com/channel/UCx779q-XjReOPcBhw8OPBbQ',
  donate: 'https://secure.givelively.org/donate/washington-first-robotics/slipstream-nchs',
  amazonWishlist:
    'https://www.amazon.com/registries/gl/guest-view/2JHRWUBNXL3PI?language=en-US&ref_=cm_sw_r_apin_ggr-subnav-share_3WM6TNH3FX72DABKHMAW',
  wcpWishlist: 'https://docs.google.com/document/d/1uf_QlSd47jZM4Pwl9WvalwsUa-TgdaSoHjdC9Yn4Mqo/edit?tab=t.0',
  sponsorPacket: 'https://drive.google.com/file/d/13o-xQXF21oH17XPGinWAuE5w_L2Dgu02/view',
  sponsorPacketEmbed: 'https://drive.google.com/file/d/13o-xQXF21oH17XPGinWAuE5w_L2Dgu02/preview',
  interestForm:
    'https://docs.google.com/forms/d/e/1FAIpQLSetPTdANOBZI6rrCTVVITGx_joVaB3Zt0FshITG4Laj8aOnLg/viewform',
  map: 'https://www.google.com/maps/search/?api=1&query=North+Creek+High+School+Bothell+WA',
  mapEmbed:
    'https://maps-api-ssl.google.com/maps?hl=en-US&ll=47.824257,-122.182776&output=embed&q=47.824395,-122.182788&z=16',
  firstInspires: 'https://www.firstinspires.org/robotics/frc',
  github: 'https://github.com/orgs/FRC-11727/repositories',
  // Not published yet — fill these in and the "Coming soon" tags disappear.
  store: null,
  technicalBinder: null,
  onePager: 'https://drive.google.com/file/d/1gedxQqLnWprqFqKd2A-Jis_c95AonJVC/view',
  handbook: 'https://drive.google.com/file/d/1frbFVXzaOs10dDiM32wCvWIXYSBxWp7o/view',
  safetyGuidelines: 'https://drive.google.com/file/d/1zrTei-tvNTQzc8g_t3B9qpjA6M_pj50U/view',
  bumperLearnings: 'https://drive.google.com/file/d/1YEmBzSVNe5-KEFTihbzvVbs0rJn6z8RD/view',
  robotCart: 'https://drive.google.com/file/d/1MEPMri-2mk2pm2kIiR3FwYhCpnMQoouB/view',
  revWishlist: null,
  mentorForm: null,
  newsletter: null,
};

// Resource rows: title, description, URL (null for Coming soon), and true for internal links.
export const resourceCategories = [
  {
    title: 'On the Grid',
    subtitle: 'Discover FIRST & SlipStream',
    items: [
      ['What is FIRST', 'The program behind it all.', 'first.html', true],
      ['FIRST Robotics Competition', 'firstinspires.org', links.firstInspires],
      ['About SlipStream', 'Who we are and where we are headed', 'about.html', true],
      ['One-pager', 'The team on a single sheet', links.onePager],
    ],
  },
  {
    title: 'Team Essentials',
    subtitle: 'Guidelines & policies',
    items: [
      ['Handbook', 'How the team runs, for students and parents', links.handbook],
      ['Safety guidelines', 'How to stay safe in the shop and at competitions', links.safetyGuidelines],
      ['Brand guidelines', 'The SlipStream Signature', 'brand.html', true],
      ['Join the team', 'How to sign up, no experience needed', 'join.html', true],
    ],
  },
  {
    title: 'Behind the Build',
    subtitle: 'Engineering & knowledge sharing',
    items: [
      ['GitHub', 'Robot code and the scouting app', links.github],
      ['Learnings: Bumpers', 'What we figured out building our first set', links.bumperLearnings],
      ['Robot cart', 'Our modular cart design on a platform truck', links.robotCart],
      ['Technical binder', 'Design decisions, season by season', links.technicalBinder],
    ],
  },
  {
    title: 'Fuel Our Journey',
    subtitle: 'Sponsorship & support',
    items: [
      ['Sponsorship packet', 'Tiers, benefits and how to give', 'sponsor-us.html#packet', true],
      ['WCP wishlist', 'West Coast Products parts, with reasons', links.wcpWishlist],
      ['REV wishlist', 'REV Robotics parts for the shop', links.revWishlist],
      ['Amazon wishlist', 'Send a tool or part directly', links.amazonWishlist],
    ],
  },
];

// Sponsor tiers, top of the grid first. `logo` is a file in public/img/sponsors/.
export const tiers = [
  { name: 'Grand Slam', amount: '$10,000+', sponsors: [] },
  {
    name: 'Pole',
    amount: '$5,000+',
    sponsors: [
      { name: 'Apple', url: 'https://apple.com', logo: 'apple.png' },
      { name: 'NASA', url: 'https://www.nasa.gov', logo: 'nasa.svg' },
      { name: 'Argosy Foundation', url: 'https://www.argosyfnd.org/partner-stories/first', logo: 'argosy.png' },
    ],
  },
  {
    name: 'Podium',
    amount: '$2,500+',
    sponsors: [
      { name: 'Fluke', url: 'https://fluke.com', logo: 'fluke.svg' },
      { name: 'Boeing', url: 'https://boeing.com', logo: 'boeing.png' },
      { name: 'Electroimpact', url: 'https://www.electroimpact.com', logo: 'electroimpact.png' },
    ],
  },
  { name: 'Pitwall', amount: '$1,000+', sponsors: [] },
  {
    name: 'Pitlane',
    amount: '$500+',
    sponsors: [
      { name: 'The Home Depot', url: 'https://www.homedepot.com/', logo: 'home-depot.png' },
      { name: 'Banner Bank', url: 'https://www.bannerbank.com/', logo: 'banner-bank.png' },
      { name: 'Triton Homes', url: 'https://triton-homes.com/index.html', logo: 'triton.png' },
      { name: 'Best in Class', url: 'https://bestinclasseducation.com/locations/bothell/', logo: 'best-in-class.png' },
      { name: 'HEMA Real Estate', url: 'https://hemarealestate.com/', logo: 'hema-real-estate.png' },
      { name: 'State Farm - Rocio Luna-Culotti, Local Bothell Agent, 425-318-4143', url: 'tel:+14253184143', logo: 'state-farm.png' },
      { name: 'TAP Plastics', url: 'https://www.tapplastics.com/', logo: 'tap-plastics.png' },
    ],
  },
  {
    name: 'Paddock',
    amount: '$100+',
    sponsors: [
      { name: 'Safeway', url: 'https://safeway.com', logo: 'safeway.svg' },
      { name: 'Fey & Grey Orthodontics', url: 'https://www.feyandgrey.com/', logo: 'fey-grey.png' },
    ],
  },
];

export const allSponsors = tiers.flatMap((t) => t.sponsors.map((s) => ({ ...s, tier: t.name })));

export const stemValues = [
  {
    title: 'Build from iteration',
    body: 'Real engineering happens through trial and error. We quickly design, test, fail, and improve, where each prototype is a step forward in understanding concepts.',
  },
  {
    title: 'Data-driven decisions',
    body: 'We rely on evidence, testing, and metrics over assumptions to guide our team’s design, strategy, and performance.',
  },
  {
    title: 'Shared acceleration of knowledge',
    body: 'Just like slipstreaming reduces resistance, we help each other by sharing knowledge, ideas, and techniques to help everyone learn efficiently.',
  },
  {
    title: 'Creative engineering with purpose',
    body: 'Innovation isn’t just about building something new but building something that works better, smarter, and more reliably under constraints. We make sure new ideas meet these purposes.',
  },
];

export const teamValues = [
  {
    title: 'Lift as we climb',
    body: 'True growth happens together, by collaborating and learning from each other. We build mentorship, active coaching, accountability, and support to accelerate as a team.',
  },
  {
    title: 'Inclusive momentum',
    body: 'Every voice matters in design, strategy, and decision-making. We know a stronger SlipStream comes from more people working together.',
  },
  {
    title: 'Shared wins, shared learning',
    body: 'We celebrate results together, but we also value the mistakes that taught us how to improve and iterate.',
  },
];

// Home page "Our progress" track. Keep them in the order they happened.
export const progress = [
  {
    when: 'May 2025 – March 2026',
    title: 'Advocacy for FIRST at North Creek',
    body: 'Advocated for FIRST Robotics at the state, district and school level. Through persistence and collaboration, helped establish North Creek High School’s first FRC team.',
    img: 'brand/first-logo.png',
    logo: 'light',
  },
  {
    when: 'July – August 2026',
    title: 'Summer training and infrastructure development',
    body: 'Gained hands-on robotics experience through training and mentorship from the FIRST community.',
    img: 'team/summer-training.jpg',
    portrait: true,
    pos: '50% 30%',
  },
  {
    when: '2026',
    title: 'Green flag',
    body: 'SlipStream is founded at North Creek High School. New team, new season, building from scratch.',
    img: 'team/out-meeting.jpg',
    portrait: true,
  },
  {
    when: 'Sept 2026',
    title: 'Tryouts',
    body: 'Hardware, design, programming, business, media and outreach. No robotics experience required.',
    img: 'team/tryouts.jpg',
  },
  {
    when: 'Fall 2026',
    title: 'Venturi',
    body: 'Our first robot ever, built in three weeks from a kitbot and then re-motored, re-geared and netted.',
    img: 'robots/venturi/venturi-lit.jpg',
    href: 'robots.html#venturi',
  },
  {
    when: 'Oct 2026 · Off-season',
    title: 'PNW Block Party',
    body: 'Our first competition with our own robot. We brought Venturi, the first robot we ever built, to the event hosted by 2910 Jack in the Bot.',
    img: 'team/team-blockparty.jpg',
    href: 'events.html#block-party',
    sides: [
      { title: 'Bordie Blast', note: 'Drive crew on 9988 Gravi-Tee-Rex, 4th-seed playoffs', img: 'events/bordie-blast/bordie-gravi.jpg', href: 'events.html#bordie' },
      { title: 'Girls Gen', note: 'Shadowed Team 9450 in the pits', img: 'events/girls-gen/gg-queue.jpg', href: 'events.html#girls-gen' },
    ],
  },
  {
    when: 'Nov 2026',
    title: 'Swerve Drive',
    body: 'Swerve modules assembled, tubes cut, electronics in hand. Krakens and a bellypan are next.',
    img: 'robots/swervie/swerve-chassis.jpg',
    href: 'robots.html#swervie',
  },
  {
    when: 'Dec 2026',
    title: 'Mock Kickoff',
    body: 'A full rehearsal of kickoff day, so we are ready when the real game is revealed.',
    img: 'shop/mockkickoff.png',
  },
  {
    when: 'Dec 2026',
    title: 'CAD Workshop',
    body: 'A hands-on workshop to help elementary and middle school students build CAD skills.',
    img: 'mentorship/cad-workshop/cad-workshop.png',
  },
  {
    when: 'Jan 2027',
    title: 'Kickoff',
    body: 'Getting ready for BIOCORE. Our rookie season starts the moment the new game is revealed.',
    img: null,
    flag: true,
  },
];

export const subteams = [
  {
    name: 'Hardware',
    body: 'Mechanical, fabrication, and electrical. If it gets cut, drilled, bolted, or wired, it goes through Hardware.',
  },
  {
    name: 'Design',
    body: 'CAD and prototyping. Design turns strategy into parts we can make in our own shop.',
  },
  {
    name: 'Programming',
    body: 'Robot code, controls, and autonomous, plus tools like our match-scouting app.',
  },
  {
    name: 'Business',
    body: 'Sponsorships, grants, fundraising, and budget. Business keeps the team funded and moving.',
  },
  {
    name: 'Media',
    body: 'Brand, photo, video, this website, and award submissions. Media makes sure our story gets told.',
  },
  {
    name: 'Outreach',
    body: 'Community and school events that put robots in front of people who have never driven one.',
  },
];

export const communityEvents = [
  {
    id: 'sustainamania',
    name: 'Bothell Sustainamania',
    tag: 'Community',
    body: 'At Bothell Sustainamania, our team brought robotics and sustainability together through interactive games, educational posters, and hands-on activities. Children and parents explored how technology and engineering can contribute to a more sustainable future.',
    photos: [
      ['outreach/community/sustainamania/activity.jpg', 'Children drawing at the SlipStream activity table', 776 / 1035],
      ['outreach/community/sustainamania/booth.jpg', 'Visitors gathered around the Sustainamania booth', 4 / 3],
      ['outreach/community/sustainamania/team.jpg', 'SlipStream students standing beside their team banner', 4 / 3],
      ['outreach/community/sustainamania/poster.jpg', 'SlipStream display about electronics recycling and sustainable robotics', 4 / 3],
    ],
  },
  {
    id: 'rotary',
    name: 'Rotary Event',
    tag: 'Community',
    body: 'Our team introduced SlipStream to local Rotary members and business leaders, sharing the story behind North Creek High School’s first FRC team. The presentation highlighted our goals, ongoing projects, and how community partnerships help students develop engineering, teamwork, and leadership skills.',
    photos: [
      ['outreach/community/rotary/presentation.jpg', 'A SlipStream student speaking into a microphone at the Rotary event', 4 / 3],
      ['outreach/community/rotary/slides.jpg', 'SlipStream members presenting slides beside the team banner', 4 / 3],
      ['outreach/community/rotary/team.jpg', 'SlipStream students posing with their banner at the Rotary event', 4 / 3],
      ['outreach/community/out-barrels.jpg', 'SlipStream students and a guest standing in front of the Rotary presentation display', 4 / 3],
    ],
  },
  {
    id: 'dandiya',
    name: 'Dandiya Night',
    tag: 'Community',
    body: 'An evening of music, dance, and cultural celebration became an opportunity to connect robotics with the community. Alongside fundraising efforts, our students shared their journey as a rookie FRC team and encouraged people from all backgrounds to explore STEM.',
    photos: [
      ['outreach/community/dandiya/booth.jpg', 'Visitors talking with volunteers at a Dandiya night booth', 3 / 4],
      ['outreach/community/dandiya/group.jpg', 'SlipStream members and volunteers gathered behind the Tiranga table', 4 / 3],
      ['outreach/community/dandiya/sticks.jpg', 'Two volunteers behind a display of colorful Dandiya sticks', 776 / 1035],
      ['outreach/community/dandiya/team.jpg', 'Two students at a table with Dandiya sticks and refreshments', 776 / 1035],
    ],
  },
  {
    id: 'beer-b-que',
    name: 'Beer-B-Que',
    tag: 'Community',
    body: 'Live robot demonstrations sparked conversations with local families and businesses. Showcasing our robot in action gave students an opportunity to explain their engineering decisions, share their experiences, and connect with the community that supports them.',
    photos: [
      ['outreach/community/beer-b-que/demo.jpg', 'Visitors watching a robot demonstration at Beer-B-que', 4 / 3],
      ['outreach/community/beer-b-que/booth.jpg', 'SlipStream students beside the team banner and robot at the outdoor booth', 4 / 3],
      ['outreach/community/beer-b-que/students.jpg', 'Three students talking under a tree at Beer-B-que', 583 / 1035],
      ['outreach/community/out-bbq.jpg', 'Students gathered around a robot for a group photo at Beer-B-que', 1163 / 872],
    ],
  },
];

export const districtEvents = [
  {
    id: 'jag-day',
    name: 'Jag Day',
    tag: 'Northshore SD',
    body: 'As the school year wrapped up, SlipStream gave students a first look at the FIRST Robotics Competition (FRC). For incoming Jaguars, it was an early chance to meet the team, ask questions, and picture themselves building a robot at North Creek High School.',
    photos: [
      ['outreach/school/first-day/banner.jpg', 'Two students beside the SlipStream banner and NCHS robotics display', 4 / 3],
      ['outreach/school/first-day/welcome.jpg', 'Students holding yellow balls above the robotics welcome table', 4 / 3],
      ['outreach/school/first-day/selfie.jpg', 'SlipStream members taking a group selfie in the courtyard', 4 / 3],
      ['outreach/school/out-trifold.jpg', 'Team members behind the NCHS FRC trifold on Jag Day', 4 / 3],
    ],
  },
  {
    id: 'jag-jumpstart',
    name: 'Jag Jumpstart',
    tag: 'Northshore SD',
    body: 'Outside the Jaguar Café, our team welcomed students back to campus and introduced them to SlipStream, North Creek’s first FRC team. From designing and programming robots to managing the team’s business and creating media, we showed students how their interests could fit into robotics.',
    photos: [
      ['outreach/school/jag-day/team.jpg', 'SlipStream students posing beside the NCHS robotics display at Jag Jumpstart', 1553 / 1035],
      ['outreach/school/jag-day/welcome.jpg', 'Team members talking with a visitor outside the Jaguar Café', 1553 / 1035],
      ['outreach/school/jag-day/setup.jpg', 'Students setting up chairs beside the Jag Jumpstart table', 1553 / 1035],
      ['outreach/school/out-jagcafe.jpg', 'SlipStream students behind the purple team banner at the Jaguar Café', 4 / 3],
    ],
  },
];
