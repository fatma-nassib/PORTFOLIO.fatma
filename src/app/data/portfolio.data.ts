export type NavItem = {
  readonly id: string;
  readonly label: string;
};

export type Stat = {
  readonly value: string;
  readonly label: string;
};

export type SkillCategory = 'engineering' | 'data' | 'infrastructure' | 'product';

export type Skill = {
  readonly name: string;
  /** Self-assessed confidence, from 0 to 100. */
  readonly level: number;
};

export type SkillGroup = {
  readonly title: string;
  readonly summary: string;
  readonly category: SkillCategory;
  readonly skills: readonly Skill[];
};

export type ProjectCategory = 'web' | 'mobile' | 'data' | 'systems';

export type ProjectFilter = { readonly value: ProjectCategory | 'all'; readonly label: string };

export type Experience = {
  readonly role: string;
  readonly company: string;
  readonly period: string;
  readonly location: string;
  readonly highlights: readonly string[];
  readonly current?: boolean;
  /** Shown instead of a length worked out from the period, e.g. for short roles. */
  readonly duration?: string;
};

export type ProjectImage = {
  /** Served from public/, without a leading slash so it works under the GitHub Pages base path. */
  readonly src: string;
  readonly alt: string;
};

/** One piece of a multi-part system, listed under the project. */
export type ProjectPart = {
  readonly label: string;
  readonly detail: string;
  /** True for the parts I built myself; the card marks them. */
  readonly mine?: boolean;
};

export type Project = {
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly stack: readonly string[];
  readonly category: ProjectCategory | readonly ProjectCategory[];
  readonly url?: string;
  readonly linkLabel: string;
  readonly featured?: boolean;
  /** Screenshots; the first one is the card cover. */
  readonly images?: readonly ProjectImage[];
  readonly parts?: readonly ProjectPart[];
};

export type Education = {
  readonly qualification: string;
  readonly institution: string;
  readonly period: string;
  readonly detail?: string;
  /** Subjects in which this was the top result. */
  readonly bestIn?: readonly string[];
  /** Other school honours. */
  readonly awards?: readonly string[];
};

export type Certification = {
  readonly name: string;
  readonly issuer: string;
  readonly issued: string;
  readonly focus: SkillCategory;
  /** Public credential link, omit when the certificate is offline only. */
  readonly url?: string;
  /** Shown before "Show all"; keep this to about six. */
  readonly featured?: boolean;
};

export type ContactLink = {
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly icon: 'envelope' | 'github' | 'linkedin' | 'whatsapp' | 'phone';
  /** Tooltip and accessible name for the icon-only link. */
  readonly title: string;
};

export const PROFILE = {
  name: 'Fatma Nassib Abdallah',
  title: 'Technology Graduate',
  location: 'Dar es Salaam, Tanzania',
  email: 'abdallah.nassib.fatma@gmail.com',
  phone: '+255 616 432 464',
  phoneHref: 'tel:+255616432464',
  /** WhatsApp number in international format (digits only, no `+`). */
  whatsapp: '255673732464',
  whatsappDisplay: '+255 673 732 464',
  whatsappHref: 'https://wa.me/255673732464',
  linkedin: 'https://www.linkedin.com/in/fatma-abdallah-21665b277',
  github: 'https://github.com/fatma-nassib',
  availability: 'Open to graduate roles in software development, cybersecurity, and networking',
  /** Relative path to the CV inside `public/` (leading slash = site root). */
  cvFile: '/Fatma_Nassib_Official_CV.pdf',
} as const;

export const IMAGES = {
  /** Hero portrait (served from public/). */
  hero: 'images/fatma-hero.jpg',
  /** Navigation avatar (served from public/). */
  avatar: 'images/fatma-avatar.jpg',
  /** About-section portrait (served from public/). */
  portrait: 'images/fatma-about.jpg',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
];

export const HERO = {
  greeting: "I'm Fatma Nassib Abdallah.",
  roles: 'Web and mobile development, cybersecurity, and networking.',
  /** Typed one after another in the hero: "I build …". */
  builds: ['web apps', 'mobile apps', 'secure networks', 'tools that catch mistakes'],
  eyebrow: 'Software developer in Dar es Salaam',
  bio: 'Fresh out of the University of Dar es Salaam with real work behind me: a ride-sharing app, tools for health data, and plenty of bugs squashed along the way.',
  /** Light-theme hero: stamped headline broken into fixed lines. */
  headline: ['Building', 'software', 'that carries'],
  headlineTail: 'weight.',
} as const;

export const ABOUT_TEXT =
  'I’m Fatma, a 2026 Computer Science graduate from the University of Dar es Salaam who loves building things people actually use. ' +
  'I care about the small details: a button that is easy to find, a mistake caught before it reaches a report. ' +
  'On Rishfy, our final year ride-sharing app, I built the Flutter app and the service that keeps passengers and drivers updated on their trip. ' +
  'At DHIS2 I made a tool that spots errors in health records, and at the Tanzania Revenue Authority I kept a department network running. ' +
  'Some of my favourite moments, though, were the weeks I mentored students taking their first steps in tech. ' +
  'Away from the screen you will find me lost in a novel, on skates, or out on my bike. ' +
  'And before code there was geography, the subject I topped at both O-Level and A-Level, which may explain why I still like knowing how things connect.';

export const EXPERIENCE: readonly Experience[] = [
  {
    role: 'Software Tester',
    company: 'Imagine Worldwide Tanzania',
    period: '02 Sep 2026 - 30 Oct 2026',
    location: 'Tanzania',
    highlights: [
      'Tested each feature against the written requirements to confirm it behaved as specified.',
      'Found and reported defects and unexpected behaviour to the development team, then confirmed the fixes.',
    ],
  },
  {
    role: 'Assistant IT and Conference Technology Lead',
    company: 'PAYCON AFRICA',
    period: 'Apr 2026 - Sep 2026',
    location: 'Addis Ababa, Ethiopia, remote',
    highlights: [
      'Supported conference technology and online systems for a payments organization operating across Africa.',
      'Helped plan technical requirements, participant systems, and live event support.',
    ],
  },
  {
    role: 'ICT Mentor',
    company: 'Help to Help, TGEE IT Bootcamp',
    period: 'Mar 2026 - Apr 2026',
    duration: '2 weeks',
    location: 'Dar es Salaam, Tanzania',
    highlights: [
      'Helped deliver ICT sessions on digital literacy, internet safety, and introductory programming.',
      'Mentored students on study and career options in technology.',
    ],
  },
  {
    role: 'Developer & Project Manager',
    company: 'Youth Team Up, EU Erasmus+ Diverse Grow',
    period: 'Jul 2025 - Jun 2026',
    location: 'Remote',
    highlights: [
      'Coordinated tasks and deadlines with a youth team working across several countries.',
      'Worked on the Angular platform and its resource-sharing features.',
    ],
  },
  {
    role: 'Software Developer Trainee',
    company: 'District Health Information Software (DHIS2)',
    period: 'Jul 2025 - Sep 2025',
    location: 'Dar es Salaam, Tanzania',
    highlights: [
      'Developed Angular modules for DHIS2 district health reporting.',
      'Built a Tracker Data Quality Analysis app using the DHIS2 REST API to show data issues on a dashboard.',
    ],
  },
  {
    role: 'IT Technician Trainee',
    company: 'Tanzania Revenue Authority (TRA)',
    period: 'Jul 2024 - Sep 2024',
    location: 'Dar es Salaam, Tanzania',
    highlights: [
      'Diagnosed hardware and software faults on office workstations and peripherals.',
      'Configured and maintained the department LAN.',
    ],
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Frontend',
    summary: 'Web interfaces and reusable components',
    category: 'engineering',
    skills: [
      { name: 'Angular', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript', level: 88 },
      { name: 'React', level: 80 },
      { name: 'Next.js', level: 78 },
      { name: 'Flutter', level: 75 },
      { name: 'React Native', level: 72 },
    ],
  },
  {
    title: 'Backend and APIs',
    summary: 'Server apps, APIs, and integrations',
    category: 'engineering',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Fastify', level: 82 },
      { name: 'REST APIs', level: 85 },
      { name: 'Python', level: 78 },
      { name: 'Java', level: 75 },
      { name: 'PHP', level: 70 },
    ],
  },
  {
    title: 'Data and Databases',
    summary: 'Database design, queries, and data checks',
    category: 'data',
    skills: [
      { name: 'PostgreSQL', level: 85 },
      { name: 'SQL', level: 88 },
      { name: 'PostGIS', level: 75 },
      { name: 'MySQL', level: 78 },
      { name: 'Redis', level: 72 },
      { name: 'Kafka', level: 70 },
    ],
  },
  {
    title: 'Infrastructure and Security',
    summary: 'IT support, networking, LAN, and cybersecurity',
    category: 'infrastructure',
    skills: [
      { name: 'Docker', level: 78 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'Linux / Unix', level: 80 },
      { name: 'Networking', level: 78 },
      { name: 'LAN Configuration and Maintenance', level: 78 },
      { name: 'IT Technician Support', level: 85 },
      { name: 'Cybersecurity', level: 75 },
    ],
  },
];

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  { value: 'all', label: 'All' },
  { value: 'web', label: 'Web' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'data', label: 'Data' },
  { value: 'systems', label: 'Systems' },
];

export const PROJECTS: readonly Project[] = [
  {
    title: 'Rishfy',
    subtitle: 'Ride-sharing platform, final year project',
    description:
      'A ride-sharing platform for Tanzanian commuters, built as a team for our final year project. Drivers post routes, passengers book seats and follow the trip live. I owned the Flutter mobile app and built the notification service that sends push, SMS, and in-app messages for every booking and trip event.',
    stack: ['Flutter', 'Dart', 'TypeScript', 'Node.js', 'Fastify', 'gRPC', 'Kafka', 'Firebase', 'PostgreSQL', 'Docker'],
    category: ['systems', 'mobile'],
    url: 'https://github.com/godblesskaaya/rishfy',
    linkLabel: 'View on GitHub',
    featured: true,
    images: [
      { src: 'images/projects/rishfy-cover.webp', alt: 'Rishfy app: searching routes, booking a seat, and tracking a trip live' },
      { src: 'images/projects/rishfy-find-routes.webp', alt: 'Rishfy route search between Tanzanian cities' },
      { src: 'images/projects/rishfy-book-seat.webp', alt: 'Rishfy route details with price, seats, vehicle, and driver rating' },
      { src: 'images/projects/rishfy-live-tracking.webp', alt: 'Rishfy live trip tracking with emergency tools' },
      { src: 'images/projects/rishfy-driver-routes.webp', alt: 'Rishfy driver posting a route with seats and price' },
    ],
    parts: [
      { label: 'Mobile app', detail: 'Flutter: search, booking, mobile money, live trips', mine: true },
      { label: 'Notification service', detail: 'Push, SMS, in-app and OTP over gRPC and Kafka', mine: true },
      { label: 'Admin dashboard', detail: 'Next.js' },
      { label: 'Backend', detail: 'Seven Node.js services, PostgreSQL with PostGIS' },
    ],
  },
  {
    title: 'Diverse Grow Platform',
    subtitle: 'Youth Team Up, EU Erasmus+',
    description:
      'An Angular platform for people working across the agricultural supply chain. I worked on the platform and coordinated project tasks.',
    stack: ['Angular', 'TypeScript', 'Agile Delivery'],
    category: 'web',
    url: 'https://diverse-grow-vfinal.vercel.app',
    linkLabel: 'View live site',
    images: [
      { src: 'images/projects/diverse-grow-hero.webp', alt: 'Diverse Grow home page: Transforming African Agriculture' },
      { src: 'images/projects/diverse-grow-process.webp', alt: 'Diverse Grow farm-to-market process, from supplier to transport' },
      { src: 'images/projects/diverse-grow-roles.webp', alt: 'Diverse Grow sign-up options for each role in the supply chain' },
    ],
  },
  {
    title: 'Tracker Data Quality Analysis',
    subtitle: 'DHIS2, field training project',
    description:
      'An Angular app that checks health facility records through the DHIS2 REST API and displays data quality issues.',
    stack: ['Angular', 'DHIS2 REST API', 'TypeScript'],
    category: 'data',
    url: 'https://github.com/fatma-nassib/Tracker-Data-Quality-Analysis-App-',
    linkLabel: 'View on GitHub',
    images: [
      {
        src: 'images/projects/tracker-mockup.webp',
        alt: 'DHIS2 dashboard for tracker data quality: issue counts, charts by facility and type, and a completeness trend',
      },
    ],
  },
  {
    title: 'UniSupport',
    subtitle: 'University support assistant',
    description:
      'A university project that answers student questions about courses, registration, and campus services using university documents.',
    stack: ['Python', 'Machine Learning', 'Flask', 'JavaScript'],
    category: 'web',
    url: 'https://unisupport.rejoda.co.tz/',
    linkLabel: 'View live site',
    images: [
      {
        src: 'images/projects/unisupport-mockup.webp',
        alt: 'UniSupport chat answering a course registration question with source documents',
      },
    ],
  },
  {
    title: 'Personal Portfolio',
    subtitle: 'Portfolio website',
    description:
      'A responsive portfolio presenting my projects, experience, certificates, and work across software development, cybersecurity, and networking. Built with Angular, TypeScript, and Tailwind CSS, and deployed on GitHub Pages.',
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'GitHub Pages'],
    category: 'web',
    url: 'https://fatma-nassib.github.io/PORTFOLIO.fatma/',
    linkLabel: 'View live portfolio',
    images: [{ src: 'images/projects/portfolio-hero.webp', alt: 'This portfolio home page in dark theme' }],
  },
];

export const INTERESTS: readonly string[] = [
  'Reading novels',
  'Skating',
  'Bike riding',
  'Cooking',
  'Swimming',
  'Travelling',
  'Music',
];

export const EDUCATION: readonly Education[] = [
  {
    qualification: 'Bachelor of Science in Computer Science',
    institution: 'University of Dar es Salaam, College of ICT',
    period: 'Graduated 2026',
    detail: 'Final year project: Rishfy, a ride-sharing platform.',
  },
  {
    qualification: 'Advanced Certificate of Secondary Education (A-Level)',
    institution: 'RoNeCa Girls High School',
    period: '2023',
    detail: 'Combination: PGM (Physics, Geography, Mathematics).',
    bestIn: ['Geography'],
    awards: ['Academic Prefect certificate'],
  },
  {
    qualification: 'Certificate of Secondary Education (O-Level)',
    institution: 'RoNeCa Girls Secondary School',
    period: '2020',
    detail: 'Class: Science.',
    bestIn: ['Basic Mathematics', 'English', 'Geography', 'Civics', 'History', 'Chemistry'],
    awards: ['Best Student of the Year, Form 4', 'Best Student of the Year, Form 3'],
  },
];

export const CERTIFICATIONS: readonly Certification[] = [
  { name: 'CCNA: Network Fundamentals', issuer: 'Online course', issued: 'Nov 2024', focus: 'infrastructure', url: '/7610982_78249501732885139769.pdf' },
  { name: 'Network Technician Career Path Exam', issuer: 'Cisco Networking Academy', issued: 'Aug 2024', focus: 'infrastructure', url: '/Network_Technician_Career_Path_certificate_fattenacious2714-gmail-com_18e19c73-16d2-4eec-8a4f-82f5d8670225.pdf' },
  { name: 'CCNA: Introduction to Networks', issuer: 'University of Dar es Salaam / Cisco Networking Academy', issued: 'May 2025', focus: 'infrastructure', url: '/_certificate_fattenacious2714-gmail-com_6ba1b7bd-d47f-4802-bab7-dafa4835dbf8.pdf', featured: true },
  { name: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: 'University of Dar es Salaam / Cisco Networking Academy', issued: 'May 2025', focus: 'infrastructure', url: '/_certificate_fattenacious2714-gmail-com_9208da13-ae3f-4118-9cce-a353c5a6e12f.pdf', featured: true },
  { name: 'CCNA: Enterprise Networking, Security, and Automation', issuer: 'University of Dar es Salaam / Cisco Networking Academy', issued: 'May 2025', focus: 'infrastructure', url: '/_certificate_fattenacious2714-gmail-com_238752a0-0a26-46b9-b040-b280bcabc759.pdf', featured: true },
  { name: 'Networking Essentials', issuer: 'African Child Projects / Cisco Networking Academy', issued: 'Apr 2025', focus: 'infrastructure', url: '/Fatma_Nassib%20Abdallah_fattenacious2714%40gmail.com-2.pdf' },
  { name: 'Introduction to Cybersecurity', issuer: 'African Child Projects / Cisco Networking Academy', issued: 'Apr 2025', focus: 'infrastructure', url: '/Fatma_Nassib%20Abdallah_fattenacious2714%40gmail.com-1.pdf' },
  { name: 'Cybersecurity Essentials', issuer: 'African Child Projects / Cisco Networking Academy', issued: 'Apr 2025', focus: 'infrastructure', url: '/Fatma_Nassib%20Abdallah_fattenacious2714%40gmail.com.pdf' },
  { name: 'Cyber Threat Management', issuer: 'African Child Projects / Cisco Networking Academy', issued: 'Feb 2025', focus: 'infrastructure', url: '/_certificate_fattenacious2714-gmail-com_85e21252-507c-4ad8-97b6-5cb5c99c28a1.pdf', featured: true },
  { name: 'Endpoint Security', issuer: 'African Child Projects / Cisco Networking Academy', issued: 'Jan 2025', focus: 'infrastructure', url: '/_certificate_fattenacious2714-gmail-com_47fc762b-fe13-43d6-9315-365f09d9d05a.pdf', featured: true },
  { name: 'Social Engineering Defense', issuer: 'CyberCode Security', issued: 'Dec 2025', focus: 'infrastructure', url: '/FATMA%20NASSIB%20ABDALLAH%20(copy%201).pdf' },
  { name: 'Digital Privacy and Security Culture', issuer: 'CyberCode Security', issued: 'Dec 2025', focus: 'infrastructure', url: '/FATMA%20NASSIB%20ABDALLAH.pdf' },
  { name: 'Red and Blue Teaming Strategies for Fortified Defense', issuer: 'CyberCode Africa', issued: 'May 2025', focus: 'infrastructure', url: '/WhatsApp%20Image%202025-07-08%20at%2010.52.44.jpeg' },
  { name: 'Data Analytics Essentials', issuer: 'African Child Projects / Cisco Networking Academy', issued: 'Jan 2025', focus: 'data', url: '/_certificate_fattenacious2714-gmail-com_7b0bba82-7067-4b4c-a030-4aa73c38d6e9.pdf' },
  { name: 'Introduction to Data Science', issuer: 'African Child Projects / Cisco Networking Academy', issued: 'Dec 2024', focus: 'data', url: '/Introduction_to_Data_Science_certificate_fattenacious2714-gmail-com_a8124faf-dd6c-4353-8204-0806dd4bb607.pdf' },
  { name: 'DHIS2 Online Academy Certificate', issuer: 'DHIS2 Online Academy', issued: '2025', focus: 'engineering', url: '/hisp%20GEN-D001-en%20Certificate%20_%20DHIS2%20Online%20Academy.pdf', featured: true },
  { name: 'Technology Track Mentorship Program', issuer: 'STEMHER Network Tanzania', issued: '2025', focus: 'product', url: '/Fatma%20Abdallah.pdf' },
  { name: 'Diverse Grow Project Certificate of Attendance', issuer: 'YouthTeamUp', issued: 'Jul 2025', focus: 'product', url: '/4th%20SVE%20certificate_0092.pdf' },
  { name: 'YouthTeamUp Deep Virtual Exchange (DVE)', issuer: 'YouthTeamUp', issued: '2026', focus: 'product', url: '/DVE%2004%202026%20-%20Fatma.pdf' },
  { name: 'The Role of AI and Digital Skills for Career Success', issuer: 'Imbeju SmartElite', issued: 'Mar 2026', focus: 'product', url: '/certificate-Fatma-Abdallah-.png' },
  { name: 'ICT Skills Mentor', issuer: 'Help to Help Foundation', issued: 'Apr 2026', focus: 'product', url: '/FATMA%20NASSIB%20ABDALLAH%20-%20mentor.pdf' },
  { name: 'Web Development Certificate', issuer: 'Power Learn Project (PLP)', issued: '2024', focus: 'engineering' },
];

export const LEADERSHIP: readonly string[] = [
  'Imbeju Smart-Elite Ambassador, CRDB Foundation, Feb 2026 - Sep 2026',
  'Cybersecurity Ambassador, CyberCode Africa, 2026',
];

export const CONTACT_LINKS: readonly ContactLink[] = [
  { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: 'envelope', title: `Email ${PROFILE.name}` },
  { label: 'WhatsApp', value: PROFILE.whatsappDisplay, href: PROFILE.whatsappHref, icon: 'whatsapp', title: `Message ${PROFILE.name} on WhatsApp` },
  { label: 'Phone', value: PROFILE.phone, href: PROFILE.phoneHref, icon: 'phone', title: `Call ${PROFILE.phone}` },
  { label: 'LinkedIn', value: 'fatma-abdallah', href: PROFILE.linkedin, icon: 'linkedin', title: 'LinkedIn profile' },
  { label: 'GitHub', value: 'fatma-nassib', href: PROFILE.github, icon: 'github', title: 'GitHub profile' },
];

/** FormSubmit AJAX endpoint; first use requires confirming the activation email. */
export const CONTACT_FORM_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;
