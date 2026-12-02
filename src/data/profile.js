export const profile = {
  name: 'Muhammad Ibrahim Bin Yunus',
  shortName: 'Ibrahim',
  role: 'Software Engineering Student · Full-Stack',
  email: 'ibrahimyunus0512@gmail.com',
  github: 'https://github.com/Ibrahimyunus0512',
  linkedin: 'https://www.linkedin.com/in/ibrahim-yunus-4670a0394/',
  location: 'Kuala Lumpur, Malaysia',
  hometown: 'Selayang',
  timeZone: 'Asia/Kuala_Lumpur',
  photo: '/profile.jpeg',
  status: 'Available for 2027 internship',
  school: 'UniKL MIIT',
  degree: 'Bachelor of Software Engineering with Honour',
  motto: 'First, solve the problem. Then, write the code.',
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#approach', label: 'Approach' },
  { href: '#journey', label: 'Journey' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
];

export const heroChips = ['Full-Stack', 'REST APIs', 'Playwright E2E'];

export const strengths = [
  {
    title: 'Full-stack delivery',
    body: 'Building features end-to-end — database schema, backend API and frontend — and shipping them as working, deployable software.',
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
  { group: 'Backend', items: ['C# / ASP.NET', 'Python (Django, FastAPI)', 'Java'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'Bootstrap 5', 'HTML / CSS'] },
  { group: 'Data', items: ['MySQL', 'PostgreSQL', 'Firebase'] },
  { group: 'Quality & Tools', items: ['Playwright', 'Docker', 'Git', 'ISO/IEC 25010'] },
];

export const process = [
  {
    step: '01',
    title: 'Scope & Constraints',
    body: 'Talk to the actual users first, pin down exact requirements, and map out edge cases before writing a single line of code.',
  },
  {
    step: '02',
    title: 'Schema & Architecture',
    body: 'Design normalized database tables, state flows, and API contracts early. Pick patterns like MVC, MVT, or Observer only where they solve a real problem.',
  },
  {
    step: '03',
    title: 'Iterative Build',
    body: 'Tackle high-risk logic first, including concurrency locking, RBAC gates, and payment idempotency, while keeping milestones structured.',
  },
  {
    step: '04',
    title: 'Test & Harden',
    body: 'Write automated unit and integration tests, run cross-browser Playwright checks, and verify the system against ISO/IEC 25010 quality metrics.',
  },
];

export const projects = [
  {
    id: 'raudhahcare',
    num: '01',
    title: 'RaudhahCare: Web-Based Orphanage Management and Donation System for Raudhatul Al-Faeez',
    category: 'Full-stack',
    summary:
      'A centralized welfare and donation platform for Raudhatul Al-Faeez orphanage that unifies public donations, volunteer drives, fundraising campaigns and back-office records (children, staff and expenses) in one system.',
    problem:
      'The orphanage managed donations, expenses, volunteer applications and resident records across scattered manual records, which made it hard to track where funds went, report transparently to donors, and coordinate volunteer drives.',
    role:
      'Sole developer. Designed the MySQL schema, built the public portal and admin portal end-to-end in ASP.NET Web Forms (C#), implemented admin authentication, the volunteer approval workflow, campaign tracking, and the executive dashboard.',
    outcomes: [
      'Single source of truth for donations, expenses and campaigns',
      'Real-time dashboard: 6-month inflow vs outflow and category breakdowns',
      'Live campaign progress tracking against fundraising goals',
      'Volunteer approval workflow with document preview and quota tracking',
      'Centralized child and staff records for caretakers',
      'Parameterized SQL across all queries to prevent SQL injection',
    ],
    tech: ['ASP.NET Web Forms', 'C#', '.NET Framework 4.7.2', 'MySQL', 'Bootstrap', 'Chart.js', 'JavaScript'],
    flow: [
      { label: 'Public portal', sub: 'Donate · Volunteer · Campaigns' },
      { label: 'Admin portal', sub: 'Session-based login' },
      { label: 'Code-behind logic', sub: 'C# · validation' },
      { label: 'Parameterized SQL', sub: 'MySqlClient' },
      { label: 'MySQL', sub: 'raudhahcare_db' },
      { label: 'Dashboard', sub: 'Chart.js KPIs & trends' },
    ],
  },
  {
    id: 'makango',
    num: '02',
    title: 'MakanGo',
    category: 'Backend API · Food delivery',
    summary:
      'A Grab-inspired food-delivery backend that manages riders, orders, nearest-rider matching and payments through a REST API built with FastAPI and PostgreSQL.',
    problem: 'Delivery apps must assign the right rider instantly and charge customers exactly once — even when many requests arrive at the same moment or the network retries a payment.',
    role: 'Built the full backend solo: REST API design, PostgreSQL schema, order state machine, Haversine-based rider matching with ETA, row-level locking and idempotent payments, plus an automated test suite.',
    outcomes: ['39 automated tests passing', '1 charge from 10 concurrent identical payments', 'Nearest free rider within 5 km + ETA'],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Pydantic', 'pytest', 'Git'],
    flow: [
      { label: 'Place order', sub: 'REST API + Pydantic validation' },
      { label: 'Accept order', sub: 'State machine rules' },
      { label: 'Match rider', sub: 'Haversine · 5 km radius' },
      { label: 'Lock & assign', sub: 'SELECT … FOR UPDATE' },
      { label: 'Pay once', sub: 'Idempotency key' },
    ],
  },
  {
    id: 'rbims',
    num: '03',
    title: 'R-BIMS: Recipe-Based Inventory Management System',
    category: 'Full-stack · Security',
    summary:
      'A web app for cafés and small food businesses that tracks ingredient stock through recipes. Every sale automatically deducts the exact ingredients used, so owners always know how many servings they can still make and what needs reordering.',
    problem:
      'Small cafés track stock by hand, so ingredient levels drift away from what was actually sold. Shortages are only discovered mid-service, and owners have no clear view of cost price, margins or when to reorder.',
    role:
      'Built the system end-to-end: designed the MySQL schema, wrote a plain PHP 8 MVC architecture with a front controller, implemented transactional sales deduction, role-based access, and the full security layer (CSRF, rate limiting, hardened sessions).',
    outcomes: [
      'Sale + ingredient deduction in one atomic database transaction',
      '"How many can I make?" calculator from live stock',
      'Low-stock alerts and restock recommendations',
      'Cost price, profit margin and max servings per menu item',
      'Admin vs staff roles enforced server-side',
      'CSRF tokens, bcrypt hashing, prepared statements and login rate limiting',
    ],
    tech: ['PHP 8', 'MVC', 'MySQL / MariaDB', 'Tailwind CSS', 'Chart.js', 'Flatpickr'],
    flow: [
      { label: 'POS sale', sub: 'Staff / Admin' },
      { label: 'Front controller', sub: 'Routing · CSRF check' },
      { label: 'Recipe lookup', sub: 'Ingredients per item' },
      { label: 'DB transaction', sub: 'Atomic stock deduct' },
      { label: 'Stock alerts', sub: 'Reorder recommendations' },
      { label: 'Dashboard', sub: 'Chart.js projections' },
    ],
  },
];

export const journey = [
  {
    when: '2027',
    title: 'Software Engineering Internship',
    org: 'Open to offers',
    body: 'Looking for a Full-Stack internship where I can build, test and ship real features across the backend and frontend.',
    upcoming: true,
  },
  {
    when: 'Ongoing',
    title: 'Bachelor of Software Engineering with Honours',
    org: 'UniKL MIIT',
    body: 'Studying software architecture, design patterns, quality engineering and full-stack development.',
    upcoming: true
  },
  {
    when: '2026',
    title: 'Malaysia Testing Cup',
    org: 'National software testing competition',
    body: 'Competed in a national software testing competition, applying ISO/IEC 25010 quality models and automated Playwright end-to-end tests.',
  },
  {
    when: '2025',
    title: 'Residential College Committee (RCC)',
    org: 'UniKL MIIT',
    body: 'Serving the residential community — organising, coordinating and representing fellow students.',
  },
  {
    when: '2024',
    title: 'Diploma in Business Information Technology',
    org: 'KPM Seri Iskandar',
    body: 'Graduated with a foundation in business information systems, database management, and IT operations.',
  },
];

export const beyond = {
  title: '',
  body: '',
};

export const certificates = [
  { title: 'Malaysia Testing Cup 2026', issuer: 'Malaysia Software Testing Board', date: '14 November 2026', image: '/certificates/MSTBLogo-512x512-wbg.jpg', link: 'https://mstb.org/testing-cup/' },
  { title: 'Understanding Digital Transformation', issuer: 'MyDIGITAL Corporation', date: 'November 29, 2026', image: '/certificates/images.png', link: 'https://www.coursera.org/account/accomplishments/verify/JEPH6I0CIGOU'},
  { title: 'Data Analytics Foundations: Turn Data into Insights', issuer: 'IBM', date: 'November 30, 2026', image: '/certificates/IBM_logo.png', link: 'https://www.coursera.org/account/accomplishments/certificate/RVSAQZU0M93H'},
  { title: 'Introduction to DevOps', issuer: 'IBM', date: 'December 1, 2026', image: '/certificates/IBM_logo.png', link: 'https://www.coursera.org/account/accomplishments/verify/CY8HHSABO4I7'}
];
