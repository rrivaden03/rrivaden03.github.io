import tennisImg from '../assets/tennis-team.jpg';
// Tennis, reading and the backup film live in now.ts: that's the file to edit for routine updates.
import { now as live } from './now';

// Years at PetSafe, worked out at build time so the copy never goes stale.
// Started in Knoxville in October 2017, so it ticks over each October.
// The site rebuilds on every push and weekly (.github/workflows/weekly-rebuild.yml).
const CAREER_START = new Date(2017, 9, 1); // month is 0-based: 9 = October
const yearWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen'];
const today = new Date();
const years = today.getFullYear() - CAREER_START.getFullYear() - (today.getMonth() < CAREER_START.getMonth() ? 1 : 0);
const yearsWord = yearWords[years] ?? String(years);
export const careerYears = yearsWord.charAt(0).toUpperCase() + yearsWord.slice(1); // "Nine"

export const site = {
  // Rotating subtitle in the hero — add/remove as you like
  roles: ['Firmware Engineer', 'IoT Builder', 'Tennis Fanatic', 'Pixel Chaser', 'Venezuelan in Ireland'],

  social: {
    github: 'https://github.com/rrivaden03',
    linkedin: 'https://www.linkedin.com/in/rrivaden/',
    goodreads: 'https://www.goodreads.com/user/show/16351345-romina',
    letterboxd: 'https://letterboxd.com/rrivaden03',
    tennis: 'https://ti.tournamentsoftware.com/player-profile/daeb4542-3686-46b8-a29b-3734d1f89244',
  },

  about: [
    "Hi! I'm Romina, originally from Venezuela. Currently living in Dundalk, Ireland, a move that made more sense than expected. Turns out the Irish and Venezuelans are the same craic, just in different languages. I build firmware and IoT software for connected pet products at PetSafe Brands — smart feeders, GPS collars, automatic litterboxes — the kind of things your pet uses but definitely doesn't appreciate.",
    "When I'm not debugging firmware at odd hours, I'm chasing a better tennis backhand, hunting for the perfect shot to photograph, or lost somewhere in a good book or film.",
  ],

  // "On the Clock" is the engineering twin of Hobbies' "Off the Clock".
  // Skills owns the stack: Experience and About don't repeat these names, so edit them here only.
  skills: {
    title: 'On the Clock',
    intro: "If it doesn't work, I blame the hardware first. Then I actually read the datasheet.",
    technical: [
      { name: 'Embedded Firmware', lead: true, blurb: 'C and FreeRTOS on connected microcontrollers: device provisioning, Wi-Fi and BLE, and over-the-air updates. From the first commit to launch, and every update after.' },
      { name: 'Cloud & IoT', blurb: "AWS IoT end to end: provisioning devices, keeping them talking over MQTT, and getting new firmware onto products already in people's homes. Daily work, not a side skill." },
      { name: 'Scripting & CI', blurb: "Python and Bash for anything I'd otherwise do twice, CMake for builds, and GitHub Actions pipelines so every push builds itself. Usually works on the second try." },
    ],
    // The smaller line under the cards; the link goes to Side Projects.
    web: { name: 'Web development', blurb: 'Not the day job, but it shows up. This site is evidence.', link: '#projects', linkLabel: 'See the side projects' },
    // One name per item, grouped so each row is one kind of thing.
    stack: [
      { label: 'Wi-Fi & BLE silicon', items: ['Espressif', 'Nordic Semiconductor', 'NXP', 'Infineon', 'Silicon Labs'] },
      { label: 'Connectivity', items: ['Wi-Fi', 'BLE', 'MQTT'] },
      { label: 'Platform', items: ['FreeRTOS', 'AWS IoT', 'OTA updates'] },
    ],
    soft: [
      'Patience: firmware-grade. Intermittent bugs are not allowed to win.',
      'Sees the whole picture: how every part talks to every other, and where requirements tend to get lost between them.',
      'Can explain BLE pairing to a product manager and a hardware engineer in the same breath. Both leave satisfied.',
    ],
  },

  experienceIntro: `${careerYears} years, two countries, same company. The problems kept changing (new chips, new protocols, new products) and the mission made it easy to stay: building things that help pet parents feel safe and connected to their animals.`,

  // `start`/`end` are "Mon YYYY"; end: 'now' marks the current role.
  // `bullets` are always shown (lead with ownership); `more` opens under the card's "More from this role".
  experience: [
    {
      company: 'PetSafe Brands · Europe',
      legalName: 'Radio Systems PetSafe Europe Ltd',
      role: 'Firmware & IoT Software Engineer',
      location: 'Dundalk, Ireland',
      start: 'Sep 2020',
      end: 'now',
      bullets: [
        'Architect a shared embedded platform for device provisioning, cloud communication, and over-the-air updates',
        'Own components from first commit to launch, and everything that comes after',
        'Build firmware for smart feeders, automatic litterboxes, GPS trackers, and containment systems',
      ],
      more: [
        'Work across Wi-Fi and BLE modules from five silicon vendors on the same platform',
        "Stay with products after they ship, alongside customer service and QA when devices don't behave",
      ],
    },
    {
      company: 'PetSafe Brands · USA',
      legalName: 'formerly Radio Systems Corporation',
      role: 'Firmware & IoT Software Engineer',
      location: 'Knoxville, TN, USA',
      start: 'Oct 2017',
      end: 'Sep 2020',
      bullets: [
        "Joined as the company launched its very first connected product, then helped take the Wi-Fi feeder into its second generation",
        'Helped start a shared firmware platform on FreeRTOS',
        'Shipped firmware for a connected litterbox and a smart door',
      ],
      more: [
        'Worked across Wi-Fi and BLE modules from three silicon vendors, the groundwork for the European role',
        'Promoted to Firmware Engineer II before the move to Ireland',
      ],
    },
  ],

  // Shown under the jobs, next to the LinkedIn link.
  education: 'Computer Engineering · Iowa State University',

  hobbies: [
    // The photo opens the page in the Hero; Hobbies shows the season record. The titles live in now.ts (achievements), not here.
    { name: 'Tennis', blurb: 'Serves still pending.', image: tennisImg, alt: 'Romina and her Leinster League tennis team holding championship shields at Carlow LTC', objectPos: '60% 50%' },
    // `lead` is the big photo in the home-page Photography block; it must be one of the gallery photos below.
    { name: 'Photography', blurb: 'Phone in hand. The crow didn\'t even flinch.', lead: '/gallery/cliffs-crow.jpg' },
    { name: 'Reading', blurb: 'Dark, tense, mysterious, and somehow also hopeful.', progress: { current: live.reading.booksRead, goal: live.reading.goal, updated: live.reading.updated }, genres: ['Thriller', 'Sci-Fi', 'Romance', 'Historical Fiction', 'Non-Fiction'] },
    { name: '& Also', also: [
      'On repeat lately: Billy Talent, Rawayana, Bad Bunny, Gorillaz. The algorithm has trust issues.',
      'The sketchbook is full of promising first pages.',
      'Sushi. Non-negotiable.',
      'Games: online with friends, solo for the story. The backlog is not improving.',
    ]},
  ],

  // The Journey owns the backstory (the About paragraph stays in the present).
  // `from` is optional: a stop without it reads "Until <to>". `to: 'now'` marks the current stop.
  // `arrival` is how you got there: 'crossing' (an ocean between) draws an arc, 'road' a straight line.
  journey: {
    tagline: "Left home with two suitcases. This is where they've been.",
    stops: [
      { city: 'Valencia', country: 'Venezuela', flag: 've' as const, to: '2011', note: 'Home. The reference point for everywhere else.' },
      { city: 'Ames', country: 'Iowa, USA', flag: 'us' as const, from: '2011', to: '2017', arrival: 'crossing' as const, note: 'Cold winters, a Computer Engineering degree, and the first real taste of far from home.' },
      { city: 'Knoxville', country: 'Tennessee, USA', flag: 'us' as const, from: '2017', to: '2020', arrival: 'road' as const, note: 'First job. First IoT product. The company liked it enough to bring me to Europe.' },
      { city: 'Dundalk', country: 'Ireland', flag: 'ie' as const, from: '2020', to: 'now', arrival: 'crossing' as const, note: "Didn't see this coming. Now it's home." },
    ],
  },

  personalFacts: [
    'Will learn your dog\'s name before yours.',
    'Will re-grip your racket before you notice it needs it.',
    'Spotify Wrapped is always confused. So is everyone else.',
    'Will make you arepas. This is not an offer made lightly.',
    'Berlin four times, with Germany and Austria well covered. Tries German everywhere. The locals are very gracious about it.',
  ],

  // Shown in this order on /gallery, grouped by `country` (de, ie, at).
  // `lead` is the big photo at the top, `wide` gives a panorama its own row, `teaser` marks the four small photos on the home page (the big one is `lead` on Photography in hobbies above).
  // `note` (optional): one line in your own words, shown under the caption when the photo is open, e.g.
  //   note: 'One short line about the moment.'
  gallery: [
    // Germany, mostly
    { country: 'de', src: '/gallery/grass-tennis-court.jpg',        alt: 'Aryna Sabalenka mid-swing on the grass court at the Berlin Open 2025, packed stands and blue summer sky behind her', caption: 'Berlin Open (WTA), Berlin', portrait: false, width: 1800, height: 1350, lead: true },
    { country: 'de', src: '/gallery/berlin-hackesche-hofe.jpg',     alt: 'Looking straight up through the ornate tile-covered courtyards of Hackesche Höfe in Berlin, Christmas tree below', caption: 'Hackesche Höfe, Berlin', portrait: true,  width: 1350, height: 1800 },
    { country: 'de', src: '/gallery/munich-park-dog.jpg',           alt: 'White fluffy dog sniffing at the edge of a pond in the Englischer Garten, Munich, person strolling through autumn leaves behind', caption: 'Englischer Garten, Munich', portrait: true,  width: 1350, height: 1800 },
    { country: 'de', src: '/gallery/berlin-cathedral-spree.jpg',    alt: 'Berliner Dom and tourist boats on the Spree river on a sunny day', caption: 'Berliner Dom & Spree, Berlin', portrait: false, width: 1800, height: 1350, teaser: true },
    { country: 'de', src: '/gallery/eisbach-surfer.jpg',            alt: 'Surfer riding the Eisbach Wave in Munich\'s Englischer Garten, crowd watching from the bridge', caption: 'Eisbach Wave, Munich', portrait: false, width: 1800, height: 1350, teaser: true },
    { country: 'de', src: '/gallery/stuttgart-library.jpg',         alt: 'Stadtbibliothek Stuttgart interior — white minimalist architecture with stacked floors of bookshelves', caption: 'Stadtbibliothek, Stuttgart', portrait: false, width: 1800, height: 1350 },
    { country: 'de', src: '/gallery/mercedes-museum.jpg',           alt: 'Vintage Mercedes-Benz W196 racing cars on display in the Mercedes-Benz Museum, Stuttgart', caption: 'Mercedes-Benz Museum, Stuttgart', portrait: false, width: 1800, height: 1350 },
    { country: 'de', src: '/gallery/gluhwein-berlin.jpg',           alt: 'Glühwein mug at Berliner Weihnachtszeit Christmas market at Alexanderplatz, Ferris wheel glowing in the background', caption: 'Alexanderplatz, Berlin', portrait: true,  width: 1350, height: 1800 },
    { country: 'de', src: '/gallery/stuttgart-spring-festival.jpg', alt: 'Wellenflug swing carousel in full spin at the Stuttgart Spring Festival, two people watching from below', caption: 'Stuttgarter Frühlingsfest, Stuttgart', portrait: true,  width: 1350, height: 1800 },
    { country: 'de', src: '/gallery/german-town-vineyards.jpg',     alt: 'Panoramic view over Esslingen am Neckar old town, with terraced vineyards in the foreground and wooded hills behind', caption: 'Esslingen am Neckar, Germany', portrait: false, width: 1800, height: 1350 },
    { country: 'de', src: '/gallery/berlin-staatsoper-dog.jpg',     alt: 'A completely unbothered dog lounging on the red carpet outside the Staatsoper für alle at Bebelplatz during the Fête de la Musique in Berlin', caption: 'Staatsoper für alle, Berlin', portrait: false, width: 1800, height: 1350, wide: true },
    // Ireland, always
    { country: 'ie', src: '/gallery/cliffs-bird-friend.jpg',        alt: 'A friend at the Cliffs of Moher, leaning on the stone wall as a seagull soars overhead in the winter light', caption: 'Cliffs of Moher, Ireland', portrait: false, width: 1800, height: 1350 },
    { country: 'ie', src: '/gallery/cliffs-crow.jpg',               alt: 'A crow perched at the Cliffs of Moher, Ireland, the cliffs and the sea behind it', caption: 'Cliffs of Moher, Ireland', note: 'Phone in hand. The crow didn\'t even flinch.', portrait: false, width: 1200, height: 900 },
    { country: 'ie', src: '/gallery/blarney-portal.jpg',            alt: 'Blarney Castle framed through a circular stone opening', caption: 'Blarney Castle, Ireland', portrait: false, width: 1800, height: 1350, teaser: true },
    { country: 'ie', src: '/gallery/howth-marina.jpg',              alt: 'Panoramic view of Howth Marina on a calm day, pier and lighthouse stretching into Dublin Bay', caption: 'Howth, Ireland', portrait: false, width: 1800, height: 739, wide: true },
    { country: 'ie', src: '/gallery/galway-beach-break.jpg',        alt: 'The Jungle Beach Break kiosk closed for the evening on the Salthill promenade, Galway Bay stretching out behind it at dusk', caption: 'Salthill, Galway', portrait: false, width: 1800, height: 1350 },
    { country: 'ie', src: '/gallery/galway-sunset-silhouette.jpg',  alt: 'A person silhouetted against the golden sunset over Galway Bay, standing on the rocky shoreline', caption: 'Galway Bay, Ireland', portrait: false, width: 1800, height: 1350 },
    { country: 'ie', src: '/gallery/clogherhead-beach.jpg',         alt: 'A dog silhouetted on the vast wet sands of Clogherhead Beach at dawn, standing alone against a soft pink and blue sunrise sky, reflection shimmering in the low tide below', caption: 'Clogherhead, Ireland', portrait: false, width: 1800, height: 1350 },
    // Austria, whenever possible
    { country: 'at', src: '/gallery/vienna-rathaus-night.jpg',      alt: 'Vienna City Hall (Rathaus) illuminated at night, Gothic spires soaring against a dark sky with a Christmas tree at its base', caption: 'Wiener Rathaus, Vienna', portrait: true,  width: 1350, height: 1800 },
    { country: 'at', src: '/gallery/salzburg-fortress.jpg',         alt: 'Austrian flag flying over Salzburg at blue hour from Hohensalzburg Fortress, city lights and the Salzach river below', caption: 'Hohensalzburg Fortress, Salzburg', portrait: true,  width: 1350, height: 1800 },
    { country: 'at', src: '/gallery/schonbrunn-willkommen.jpg',     alt: '"Willkommen" illuminated star sign at Schönbrunn Palace Christmas market at night, Vienna', caption: 'Weihnachtsmarkt Schloss Schönbrunn, Vienna', portrait: false, width: 1800, height: 1350, teaser: true },
  ],

  // `url` and `linkLabel` are optional: a project without a url shows no link.
  // `live: true` adds the lime "live" dot to the status tag.
  projects: [
    {
      name: 'Dundalk TBS Ladder',
      description: "Started as an experiment in spec-driven development: write the spec first, let tools like Spec Kit and Impeccable hold me to it, and see what survives contact with real requirements. It survived, and became a ladder for the Tennis, Badminton & Squash club where members challenge each other and the rankings sort themselves out.",
      stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Playwright', 'Spec Kit'],
      status: 'Soft launch', // switch to 'Live' once it's open to members (the live dot only shows for 'Live')
      live: true,
    },
    {
      name: 'Dundalk Tennis Club',
      description: 'A full-stack site for the club I play for: events, news, memberships, and a headless CMS. Built alongside a fellow player who is an experienced web developer, and what started as "how hard can it be" turned into a Next.js monorepo.',
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Sanity CMS'],
      url: 'https://dundalkltc.com',
      status: 'Live',
      live: true,
    },
    {
      name: 'This site',
      description: "Rebuilt from an old Jekyll site and a PDF résumé into an Astro site where the engineer and the person get equal space: the résumé became an interactive timeline and my photos got a proper gallery. It rebuilds weekly, pulls my latest film from Letterboxd, and opens a GitHub issue when my tennis or reading numbers go stale. Mostly an elaborate way of reminding myself to update things.",
      stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'GitHub Actions', 'Vercel'],
      url: 'https://github.com/rrivaden03/rrivaden03.github.io',
      linkLabel: 'View source',
      status: 'Live',
      live: true,
    },
  ],

  // Edit these in now.ts
  tennisCard: live.tennis,
  now: { reading: live.reading.current, watching: live.watchingFallback },
};
