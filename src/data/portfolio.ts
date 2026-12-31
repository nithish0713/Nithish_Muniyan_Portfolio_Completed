/** Central portfolio content for Nithish Muniyan. Keep claims accurate and update details here. */
export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Nithish Muniyan',
  displayName: 'Nithish Muniyan',
  firstName: 'NITHISH',
  seriesTag: 'THE SERIES',
  originalLabel: 'A NITHISH ORIGINAL',
  role: 'Aspiring Software Developer',
  tagline: ['Java', 'Software Development', 'Embedded Systems & IoT'],
  intro: 'B.E. Electronics and Communication Engineering (Advanced Communication Technology) student at RMK Engineering College, interested in software development, Java, embedded systems and IoT. I enjoy learning by building practical technology projects and solving problems.',
  location: 'Ranipet, Tamil Nadu',
  email: 'nithishmuniyan54@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/nithish-m-profile',
    github: 'https://github.com/nithish0713',
  },
  resumePdf: '',
  portrait: {
    src: '/assets/nithish-photo.webp',
    srcSet: '',
    alt: 'Nithish Muniyan wearing a white shirt and black tie',
  },
  interests: ['Java Development', 'Embedded Systems', 'Internet of Things', 'Telecommunication Networks'],
};

export const education = [
  {
    school: 'RMK Engineering College',
    place: 'Tamil Nadu',
    degree: 'B.E. – Electronics and Communication Engineering (Advanced Communication Technology) · ECE-ACT',
    period: '2023 – 2027',
    score: 'CGPA 7.35',
  },
];

export const experience = [
  {
    company: 'BSNL',
    role: 'Intern – Telecommunication Networks',
    place: 'Tamil Nadu',
    period: '1-week offline internship',
    points: [
      'Completed a one-week offline internship focused on telecommunication networks.',
      'Gained exposure to data communication networks and telecommunications concepts.',
    ],
  },
];

export type Metric = { value: string; label: string };
export type Project = {
  id: string; title: string; year: string; genre: string; logline: string; stack: string[];
  build: string[]; features: string[]; metrics: Metric[]; github?: string; palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};
const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const projects: Project[] = [
  {
    id: 'drain-guard', title: 'DrainGuard / HydroGuard', year: 'In development', genre: 'Embedded Systems • IoT • Environment',
    logline: 'An edge-IoT concept for detecting drain blockages and supporting safer drain maintenance.',
    stack: ['ESP32', 'Water-level sensors', 'Flow sensing', 'IoT dashboard'],
    build: ['Proposed system uses upstream and downstream water-level readings, flow information, rainfall context and motor-current feedback to help distinguish a local blockage from rain overload or downstream backup.', 'The concept includes a controlled debris-removal mechanism, jam detection and a monitoring dashboard. This is a project concept under development, not a completed deployment.'],
    features: ['Upstream and downstream water-level monitoring', 'Flow and rainfall context', 'Blockage-condition classification concept', 'Motor jam detection and safety stop', 'IoT monitoring dashboard'],
    metrics: [{ value: 'IoT', label: 'edge monitoring' }, { value: 'ESP32', label: 'controller platform' }],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' }, motif: 'flow',
  },
  {
    id: 'water-leakage', title: 'Automatic Water Leakage Detection System', year: '2026', genre: 'Embedded Systems • IoT',
    logline: 'A sensor-based concept to detect possible water leakage and support local, manual and remote monitoring.',
    stack: ['Arduino', 'Acoustic sensor', 'Flow sensor', 'IoT'],
    build: ['Designed an automatic water-leakage detection project using acoustic and flow-sensing approaches.', 'The project concept includes Local, Manual and Remote operating modes for monitoring and response.'],
    features: ['Acoustic sensing', 'Flow monitoring', 'Local / Manual / Remote modes'],
    metrics: [{ value: '3', label: 'operating modes' }],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' }, motif: 'flow',
  },
  {
    id: 'iot-weather', title: 'IoT Weather Station', year: '2024–2025', genre: 'IoT • Environmental Monitoring',
    logline: 'A learning project focused on collecting and presenting weather information using IoT and an online weather service.',
    stack: ['IoT', 'Python basics', 'OpenWeatherMap API'],
    build: ['Worked on an IoT weather-station project using weather information from the OpenWeatherMap service.', 'Explored retrieving weather data and presenting it for monitoring.'],
    features: ['Weather-data retrieval', 'API-based information access', 'Environmental monitoring'],
    metrics: [{ value: 'API', label: 'weather data source' }],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' }, motif: 'tenants',
  },
  {
    id: 'disaster-detection', title: 'AI-Based Disaster Detection System', year: 'Academic project', genre: 'Embedded Systems • IoT',
    logline: 'A prototype concept combining environmental sensors and connected hardware for disaster-condition alerts.',
    stack: ['Arduino', 'NodeMCU / ESP8266', 'Water sensor', 'DHT11', 'LED matrix'],
    build: ['Explored an embedded monitoring prototype using a water sensor and DHT11 with Arduino and NodeMCU / ESP8266.', 'The concept uses connected hardware and visual alerts to communicate detected environmental conditions.'],
    features: ['Water-level sensing', 'Temperature and humidity sensing', 'Connected monitoring', 'LED-matrix alert concept'],
    metrics: [{ value: 'IoT', label: 'connected prototype' }],
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' }, motif: 'shield',
  },
];

export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };
export const achievements: Achievement[] = [
  { id: 'nssc', title: 'Participant', org: 'NSSC 2025 – National Space Students Challenge', detail: 'Participated in a national-level space and technology challenge.', laurel: 'National-level event' },
  { id: 'technopoly', title: 'Co-coordinator', org: 'Technopoly – College Symposium', detail: 'Supported coordination and organization of the college symposium.', laurel: 'Leadership' },
];

export type Certification = { issuer: string; name: string; link: string };
export const certifications: Certification[] = [
  { issuer: 'Infosys Springboard', name: 'Software Engineering & Agile Software Development', link: 'https://infyspringboard.onwingspan.com/' },
  { issuer: 'Infosys Springboard', name: 'TechA – CompTIA Network+', link: 'https://infyspringboard.onwingspan.com/' },
  { issuer: 'Infosys Springboard', name: 'Basics of Python', link: 'https://infyspringboard.onwingspan.com/' },
  { issuer: 'Infosys Springboard', name: 'Java, IoT and AI learning certificates', link: 'https://infyspringboard.onwingspan.com/' },
  { issuer: 'NPTEL', name: 'Java Programming', link: 'https://nptel.ac.in/' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
  { id: 'languages', title: 'Programming', subtitle: 'Learning and practicing', skills: [
    { name: 'Java', mono: 'Jv', note: 'Current focus' }, { name: 'Python', mono: 'Py', note: 'Basics' }, { name: 'SQL', mono: 'Sq', note: 'Basics' },
  ] },
  { id: 'web', title: 'Web Fundamentals', subtitle: 'Foundational knowledge', skills: [
    { name: 'HTML', mono: 'Ht' }, { name: 'CSS', mono: 'Cs' },
  ] },
  { id: 'core', title: 'Core & Domain', subtitle: 'Engineering interests', skills: [
    { name: 'Embedded Systems', mono: 'Es' }, { name: 'Internet of Things', mono: 'Io' }, { name: 'Telecommunication Networks', mono: 'Tn' }, { name: 'Data Communication', mono: 'Dc' },
  ] },
  { id: 'tools', title: 'Tools & Platforms', subtitle: 'Project work', skills: [
    { name: 'Arduino', mono: 'Ar' }, { name: 'ESP32', mono: '32' }, { name: 'NodeMCU', mono: 'No' }, { name: 'GitHub', mono: 'Gh' },
  ] },
];
export const skillEvidence: Record<string, string[]> = {
  Java: ['NPTEL Java Programming'], Python: ['Infosys Springboard – Basics of Python'], SQL: ['Currently developing SQL fundamentals'],
  HTML: ['Web development fundamentals'], CSS: ['Web development fundamentals'], 'Embedded Systems': ['Academic embedded-systems projects'],
  'Internet of Things': ['IoT Weather Station', 'Water Leakage Detection System'], 'Telecommunication Networks': ['BSNL internship'],
  'Data Communication': ['BSNL internship'], Arduino: ['Water Leakage Detection System', 'Disaster Detection System'],
  ESP32: ['DrainGuard / HydroGuard project concept'], NodeMCU: ['Disaster Detection System'], GitHub: ['Personal GitHub profile'],
};

export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [
  { number: 1, title: 'The Foundation', period: '2023 – 2027', synopsis: 'The engineering journey at RMK Engineering College.', episodes: [
    { code: 'S01 E01', title: 'The Engineer', description: 'B.E. in Electronics and Communication Engineering (Advanced Communication Technology), ECE-ACT.', tags: ['B.E.', 'ECE-ACT', 'RMK Engineering College'], runtime: '2023 – 2027', palette: violet },
    { code: 'S01 E02', title: 'The Learner', description: 'Building foundations in Java, programming, data communication and engineering concepts.', tags: ['Java', 'Programming', 'Networks'], runtime: 'Ongoing', palette: ocean },
  ] },
  { number: 2, title: 'Building with IoT', period: '2024 – 2026', synopsis: 'Academic projects exploring sensors, embedded systems and connected monitoring.', episodes: [
    { code: 'S02 E01', title: 'Weather Watch', description: 'IoT Weather Station using weather data and an online API.', tags: ['IoT', 'Weather API'], runtime: '2024 – 2025', palette: jade },
    { code: 'S02 E02', title: 'Leak Alert', description: 'Automatic Water Leakage Detection System using acoustic and flow sensing.', tags: ['Arduino', 'Sensors'], runtime: '2026', palette: ocean },
    { code: 'S02 E03', title: 'DrainGuard', description: 'An edge-IoT drain blockage detection and debris-removal concept.', tags: ['ESP32', 'IoT'], runtime: 'In development', palette: amber },
  ] },
  { number: 3, title: 'Networks & Experience', period: 'BSNL Internship', synopsis: 'An introduction to telecommunication and data communication networks.', episodes: [
    { code: 'S03 E01', title: 'Inside the Network', description: 'One-week offline internship at BSNL focused on Telecommunication Networks.', tags: ['BSNL', 'Telecommunication'], runtime: '1 week', palette: crimson },
  ] },
  { number: 4, title: 'Beyond the Classroom', period: '2025', synopsis: 'Taking part in technical challenges and student leadership.', episodes: [
    { code: 'S04 E01', title: 'Space & Technology', description: 'Participation in NSSC 2025, a national-level student challenge.', tags: ['NSSC 2025'], runtime: '2025', palette: violet },
    { code: 'S04 E02', title: 'The Coordinator', description: 'Co-coordinating the college symposium Technopoly.', tags: ['Leadership', 'Technopoly'], runtime: 'College symposium', palette: amber },
  ] },
  { number: 5, title: 'The Next Chapter', period: 'Now', synopsis: 'Continuing to grow toward a career in software and technology.', episodes: [
    { code: 'S05 E01', title: 'Software Development', description: 'Strengthening Java, SQL and problem-solving skills while building practical projects.', tags: ['Java', 'SQL', 'Problem Solving'], runtime: 'In progress', palette: jade },
  ] },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export const topPicks: TopPick[] = [
  { label: 'Degree', title: 'B.E. ECE-ACT', detail: 'RMK Engineering College', palette: violet },
  { label: 'Current focus', title: 'Java', detail: 'Building programming fundamentals', palette: amber },
  { label: 'IoT project', title: 'DrainGuard', detail: 'Edge-IoT concept for drain monitoring', palette: ocean },
  { label: 'Internship', title: 'BSNL', detail: 'Telecommunication Networks', palette: crimson },
  { label: 'Achievement', title: 'NSSC 2025', detail: 'National-level student challenge', palette: jade },
  { label: 'Leadership', title: 'Technopoly', detail: 'College symposium co-coordinator', palette: amber },
  { label: 'Certification', title: 'NPTEL', detail: 'Java Programming', palette: ocean },
  { label: 'Learning', title: 'SQL', detail: 'Building database fundamentals', palette: violet },
];
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'B.E. · ECE-ACT', lines: ['RMK Engineering College', 'Electronics and Communication Engineering (Advanced Communication Technology)', '2023 – 2027'], chips: ['CGPA 7.35'] },
  { kicker: 'Focus', title: 'Learning by building.', lines: ['Java · Python basics · SQL basics', 'Embedded Systems · IoT · Telecommunication Networks'], chips: ['Java', 'IoT', 'Embedded Systems'] },
  { kicker: 'Experience', title: 'The Network Chapter', lines: ['BSNL · One-week offline internship', 'Telecommunication Networks and Data Communication Networks'] },
  { kicker: 'Projects', title: 'Engineering in Action', lines: ['DrainGuard / HydroGuard — in-development IoT concept', 'Automatic Water Leakage Detection System', 'IoT Weather Station · Disaster Detection System'] },
  { kicker: 'Achievements', title: 'Beyond the Classroom', lines: ['NSSC 2025 — National Space Students Challenge', 'Technopoly — College Symposium Co-coordinator'] },
  { kicker: 'Certified', title: 'Learning Credentials', lines: ['Infosys Springboard · Software Engineering & Agile', 'CompTIA Network+ learning · Basics of Python', 'NPTEL · Java Programming'] },
  { kicker: 'Current mission', title: 'The Next Chapter', lines: ['Growing as a software developer', 'Practicing Java, SQL and problem solving'] },
];
export type ProfileId = 'nithish' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';
export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
  { id: 'nithish', name: 'Nithish', blurb: 'The full series, in order', color: '#e5132b', order: ['about','journey','originals','picks','skills','moments','story'] },
  { id: 'recruiter', name: 'Recruiter', blurb: 'Education, skills & achievements first', color: '#4cc9ff', order: ['story','moments','skills','originals','about','journey','picks'] },
  { id: 'developer', name: 'Developer', blurb: 'Projects, stack & GitHub first', color: '#46e3a8', order: ['originals','skills','journey','moments','about','picks','story'] },
  { id: 'creative', name: 'Creative', blurb: 'The story arc & highlights first', color: '#ffb547', order: ['journey','picks','originals','moments','about','skills','story'] },
];
export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & internship', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n,s)=>n+s.episodes.length,0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Projects`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Highlights', meta: 'Selected milestones', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'Achievements', meta: `${achievements.length} Highlights • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Education • Skills • Projects', palette: violet },
};
