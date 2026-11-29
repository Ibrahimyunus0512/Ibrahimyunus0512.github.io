// Single source of truth for all portfolio content.
// Edit text here — the layout in App.jsx reads everything from this file.

export const profile = {
  name: 'Muhammad Ibrahim Bin Yunus',
  shortName: 'ibrahim',
  role: 'Software Engineer · System Architect',
  email: 'ibrahimyunus0512@gmai.com',
  location: 'Kuala Lumpur, Malaysia',
  hometown: 'Selayang',
  timeZone: 'Asia/Kuala_Lumpur',
  photo: '/profile.jpeg',
  status: 'Available for 2027 internship',
  school: 'UniKL MIIT',
  degree: 'Bachelor of Software Engineering (Hons)',
  motto: 'Build reliably, learn relentlessly, ship thoughtfully.',
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#approach', label: 'Approach' },
  { href: '#journey', label: 'Journey' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
];

export const heroChips = ['System Design', 'Sensor Fusion', 'QA · ISO/IEC 25010'];

export const stats = [
  { value: '03', label: 'Systems architected end-to-end' },
  { value: '2026', label: 'Malaysia Testing Cup competitor' },
  { value: '07', label: 'Core tools & standards' },
];

export const strengths = [
  {
    title: 'System architecture',
    body: 'Breaking a fuzzy idea into services, data flows and boundaries that a team can actually build — before anyone writes code.',
  },
  {
    title: 'Ideation & requirements',
    body: 'Turning stakeholder needs into clear user stories, priorities and acceptance criteria. The “what” and “why” before the “how”.',
  },
  {
    title: 'Design patterns',
    body: 'Choosing the right structure — Factory, Observer, layered APIs, role-based access — so systems stay easy to change.',
  },
  {
    title: 'Quality engineering',
    body: 'Defining what “good” means with ISO/IEC 25010 and proving it with automated Playwright end-to-end tests.',
  },
];

export const stack = [
  { group: 'Backend', items: ['ASP.NET / C#', 'Python / Django', 'Java'] },
  { group: 'Frontend', items: ['React 19'] },
  { group: 'Data', items: ['MySQL'] },
  { group: 'Quality', items: ['Playwright', 'ISO/IEC 25010'] },
];

export const process = [
  { step: '01', title: 'Understand', body: 'Talk to the people involved, map the real problem, write down constraints and success criteria.' },
  { step: '02', title: 'Architect', body: 'Sketch components, data models and flows. Pick patterns and trade-offs deliberately, and document them.' },
  { step: '03', title: 'Build together', body: 'Turn the blueprint into tasks, prototype the risky parts first, and keep the team aligned on the plan.' },
  { step: '04', title: 'Verify', body: 'Measure against quality standards and automate the tests, so the system is trusted — not just finished.' },
];

export const projects = [
  {
    id: 'raudhahcare',
    num: '01',
    title: 'RaudhahCare: Web-Based Orphanage Management and Donation System for Raudhatul Al-Faeez',
    category: 'Full-stack',
    summary:
      'An end-to-end welfare and donation management platform for Raudhatul Al-Faeez orphanage — built so every ringgit donated is traceable.',
    problem:
      'Donations and welfare records were hard to track and audit, with no single trusted source of truth.',
    role:
      'Designed the transactional ledger, role-based access model and audit trail; built the platform end-to-end.',
    outcomes: [
      'Zero-discrepancy donor ledger',
      'Role-based security gates',
      'Instant audit trails',
    ],
    tech: ['ASP.NET', 'C#', 'MySQL', 'Bootstrap'],
    flow: [
      { label: 'Donor & admin UI', sub: 'Bootstrap' },
      { label: 'RBAC gate', sub: 'Role checks' },
      { label: 'Ledger service', sub: 'DB transaction' },
      { label: 'Audit log', sub: 'Compliance trail' },
      { label: 'MySQL', sub: 'Source of truth' },
    ],
  },
  {
    id: 'pdr',
    num: '02',
    title: 'MakanGo',
    category: 'Indoor navigation · Sensor fusion',
    summary:
      'A Pedestrian Dead Reckoning engine that tracks people indoors without GPS, using only a smartphone’s motion sensors and the building map.',
    problem: 'GPS doesn’t work indoors, so positioning has to be estimated from step-by-step movement — and that drift adds up fast.',
    role: 'Designed the sensor-fusion pipeline: step detection, step-length estimation, heading filtering and wall-aware map matching.',
    outcomes: ['94.2% drift compensation', 'Weinberg step-length estimation', 'Real-time particle map'],
    tech: ['IMU sensors', 'Kalman filter', 'Map matching'],
    flow: [
      { label: 'Accelerometer + gyro', sub: 'Raw IMU' },
      { label: 'Step detection', sub: 'Peak finding' },
      { label: 'Step length', sub: 'Weinberg model' },
      { label: 'Heading', sub: 'Kalman filter' },
      { label: 'Map matching', sub: 'Wall collision' },
    ],
  },
  {
    id: '(R-BIMS) Recipe Based Inventory Management System ',
    num: '03',
    title: 'Recipe Stock Matrix',
    category: 'Design patterns · QA',
    summary:
      'A reactive inventory engine that deducts ingredients the moment a recipe is used and raises reorder alerts automatically — stress-tested for the Malaysia Testing Cup 2026.',
    problem: 'Kitchen stock went out of sync with what was actually cooked, and shortages were only discovered too late.',
    role: 'Architected the Factory + Observer design and the quality plan; led automated end-to-end testing with Playwright.',
    outcomes: ['Atomic ingredient deduction', 'Benchmarked on ISO/IEC 25010:2023', 'Playwright E2E test suite'],
    tech: ['Factory pattern', 'Observer pattern', 'Playwright'],
    flow: [
      { label: 'Order placed', sub: 'Event' },
      { label: 'Recipe factory', sub: 'Factory pattern' },
      { label: 'Inventory subject', sub: 'Atomic deduct' },
      { label: 'Reorder observers', sub: 'Observer pattern' },
      { label: 'E2E test suite', sub: 'Playwright' },
    ],
  },
];

export const journey = [
  {
    when: '2027',
    title: 'Software engineering internship',
    org: 'Open to offers',
    body: 'Looking for Software Engineering, Full-Stack or Application Security teams where engineering rigor meets great product design.',
    upcoming: true,
  },
  {
    when: 'Ongoing',
    title: 'Bachelor of Software Engineering (Hons)',
    org: 'UniKL MIIT',
    body: 'Studying software architecture, design patterns, quality engineering and full-stack development.',
  },
  {
    when: '2026',
    title: 'Malaysia Testing Cup',
    org: 'Competitor',
    body: 'Competed in national software testing — applying ISO/IEC 25010 quality models and automated Playwright E2E testing.',
  },
  {
    when: '2025',
    title: 'RESIDENTIAL COLLEGE COMMITTEE (RCC)',
    org: 'UniKL MIIT',
    body: 'Serving the residential community — organising, coordinating and representing fellow students.',
  },
];

export const beyond = {
  title: '',
  body: '',
};

// ---------------------------------------------------------------------------
// CERTIFICATES
// To add one: put the image in  public/certificates/  (e.g. aws.jpg),
// then fill in a slot below. Leave `image` empty ('') to show a placeholder.
//   title  – certificate name            e.g. 'AWS Cloud Practitioner'
//   issuer – who issued it               e.g. 'Amazon Web Services'
//   date   – when you got it             e.g. 'Mar 2027'
//   image  – path from /public           e.g. '/certificates/aws.jpg'
//   link   – optional verify URL         e.g. 'https://www.credly.com/...'
// ---------------------------------------------------------------------------
export const certificates = [
  { title: 'Malaysia Testing Cup 2026', issuer: 'Malaysia Software Testing Board', date: '14 November 2026', image: '/certificates/TestingCup.jpg', link: 'https://mstb.org/testing-cup/' },
  { title: '', issuer: '', date: '', image: '', link: '' },
  { title: '', issuer: '', date: '', image: '', link: '' },
];
