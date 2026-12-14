export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  metrics: { value: string; label: string }[];
  highlights: string[];
  stack: string[];
}

export interface Project {
  name: string;
  period?: string;
  tagline: string;
  description: string;
  stack: string[];
  featured?: boolean;
  metric?: string;
  link?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  name: 'Vijeth Venkatesha',
  firstName: 'Vijeth',
  role: 'Full-Stack Software Engineer',
  location: 'Elkhart, IN',
  email: 'vijeth1410@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/vijeth-v/',
  github: 'https://github.com/Vijeth-V',
  // Google Drive file shared as "Anyone with the link". The uc?export=download form starts the
  // download straight away; to update the resume, use Drive's "Manage versions" so this ID stays the same.
  resume: 'https://drive.google.com/uc?export=download&id=14O_VelPZWMyF2Mc-WG3XqB2JvD91fvrN',
  headline: 'I modernize legacy platforms into fast, secure, cloud-ready SaaS.',
  intro:
    'Full-stack engineer with 6+ years designing, building and shipping SaaS applications with C# .NET 10, Angular, SQL Server, MongoDB, AWS and Docker. I work across the whole SDLC, from REST APIs and microservices to CI/CD and application security, and I care about software that stays fast and secure as it scales.',
  about: [
    'Right now I am leading the modernization of a legacy .NET Framework 4.x energy SaaS platform into a SOLID, microservice-style architecture on .NET 10, one module at a time, with no disruption to production users.',
    'Before that I shipped e-commerce, health-tech and cloud tooling for teams in the US, India and Nigeria. I have built payment integrations, real-time systems with Socket.IO, ETL pipelines and the dashboards on top of them.',
    'Lately I build with AI-assisted tooling such as Claude Code and Google Antigravity, which lets me spend more time on architecture, code review and the details users notice.',
  ],
  stats: [
    { value: '6+', label: 'Years shipping production software' },
    { value: '<250ms', label: 'API response at billing-day peak' },
    { value: '11K', label: 'Meter reads processed every 3 min' },
    { value: '40%', label: 'Database storage cut' },
  ],
};

export const EXPERIENCE: Experience[] = [
  {
    role: 'Software Engineer',
    company: 'Genius Tech Solutions',
    location: 'Elkhart, IN',
    period: 'May 2025 — Present',
    current: true,
    summary:
      'Leading the modernization of the legacy AnCenergy SaaS platform from .NET Framework 4.x to a SOLID, microservice-style architecture on .NET 10.',
    metrics: [
      { value: '300 rpm', label: 'at <250ms' },
      { value: '11K', label: 'reads / 3 min' },
      { value: '300+', label: 'tables removed' },
    ],
    highlights: [
      'Built domain-aligned ASP.NET Core controllers for Billing, Payments, Accounting & General Ledger, Sales Onboarding and AI Reads Middleware, each with a single business responsibility and clear module boundaries.',
      'Built an API layer over the existing SQL Server stored-procedure logic using dependency injection, so modules could move to .NET 10 one at a time with no disruption to production users.',
      'Implemented JWT authentication and role-based authorization across the new .NET 10 APIs, replacing the legacy security model on every service endpoint.',
      'Engineered the APIs for billing-due-date traffic spikes with async/await, pagination and indexed queries, sustaining 300 requests per minute at under 250ms.',
      'Integrated the Chase Payment Gateway for card and ACH payments, with automatic retries for transient failures and full transaction tracking in SQL Server 2022.',
      'Designed the recurring autopay system (payment profiles, setup and enrollment) so accounting staff can charge saved payment methods every month with no manual work.',
      'Built the ARM controller to ingest meter reads from the NextCentury API, logging raw payloads in MongoDB and running an ETL pipeline into SQL Server: 11,000 reads every 3 minutes.',
      'Integrated the UPS Shipping API to automate shipment creation and tracking.',
      'Removed 300+ redundant tables and stored procedures, cutting database storage by 40%, and migrated legacy Crystal Reports to SSRS.',
    ],
    stack: ['.NET 10', 'ASP.NET Core', 'C#', 'SQL Server 2022', 'MongoDB', 'JWT', 'SSRS', 'REST'],
  },
  {
    role: 'Software Developer',
    company: 'One Community Global',
    location: 'San Gabriel, CA',
    period: 'May 2024 — Apr 2025',
    summary:
      'Supported and extended proprietary software used by 350+ clients as part of an international engineering team.',
    metrics: [
      { value: '350+', label: 'clients' },
      { value: '30+', label: 'PRs / week' },
      { value: '25+', label: 'UI issues fixed' },
    ],
    highlights: [
      'Delivered and reviewed 30+ PRs weekly on the internal web app using Node.js, Mongoose, Express.js, Vue.js and Redux.',
      'Independently built and deployed Docker environments for the front-end and back-end applications.',
      'Resolved 25+ UI issues across devices and environments, improving user satisfaction.',
      'Led testing of the Highest Good Network app across resolutions and light/dark modes for usability and consistency.',
    ],
    stack: ['Node.js', 'Express', 'Vue.js', 'Redux', 'MongoDB', 'Docker'],
  },
  {
    role: 'Software Developer',
    company: 'University of Alabama at Birmingham',
    location: 'Birmingham, AL',
    period: 'Jan 2024 — Apr 2024',
    summary:
      'Built a serverless, cloud-based system for managing user-submitted emails and file attachments on AWS.',
    metrics: [
      { value: 'AWS', label: 'serverless' },
      { value: 'EC2', label: 'hosted UI' },
    ],
    highlights: [
      'Designed and implemented a cloud-based UI on Amazon EC2 for managing submitted email IDs and file attachments.',
      'Automated backend processing with AWS Lambda, storing emails in AWS databases and files in S3.',
      'Integrated AWS SNS to deliver email notifications automatically to the right recipients.',
    ],
    stack: ['AWS EC2', 'Lambda', 'S3', 'SNS', 'RDS'],
  },
  {
    role: 'Senior Software Developer',
    company: 'CloudMpower Technologies',
    location: 'Bangalore, India',
    period: 'Mar 2021 — Apr 2023',
    summary:
      'Built a nationwide e-commerce platform for a Nigerian bank, plus the vendor dashboard and the Node.js back end behind it.',
    metrics: [
      { value: '16K+', label: 'customers at launch' },
      { value: '1K+', label: 'req / min' },
      { value: '+7%', label: 'page speed' },
    ],
    highlights: [
      'Created a resilient e-commerce platform with secure ID verification, vendor registration and payment gateway integration, on microservices and containers.',
      'Designed the Vue.js vendor dashboard, including REST API integration, data handling and payments.',
      'Built a Node.js back end handling 1,000+ requests per minute, with caching that dramatically improved load times.',
      'Revamped the company NPM component to ES6 standards with a Vuex store for faster data retrieval.',
      'Containerized CI/CD with Docker and improved Lighthouse performance and SEO for a 7% page-speed gain.',
    ],
    stack: ['Vue.js', 'Vuex', 'Node.js', 'MongoDB', 'Docker', 'Microservices'],
  },
  {
    role: 'Software Developer',
    company: 'CloudMpower Technologies',
    location: 'Bangalore, India',
    period: 'Feb 2020 — Feb 2021',
    summary:
      'Built a web and Android app for early cancer-stage detection in partnership with an NGO.',
    metrics: [
      { value: '10K+', label: 'active users' },
      { value: '15%', label: 'better early detection' },
      { value: '20%', label: 'faster dev with Cypress' },
    ],
    highlights: [
      'Built the app with Vue.js, Apache Cordova, REST APIs and MongoDB, reaching 10,000+ active users within six months.',
      'Worked with an NGO to extend the app’s reach, improving early cancer detection rates by 15%.',
      'Deployed with Docker on DigitalOcean and streamlined CI/CD with Git.',
      'Introduced Cypress automation testing, speeding up development by 20%.',
    ],
    stack: ['Vue.js', 'Cordova', 'MongoDB', 'Docker', 'Cypress'],
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'ConnecTalk',
    period: '2024 — 2025',
    tagline: 'Real-time chat, built for scale',
    description:
      'A real-time chat app with registration, authentication, instant messaging over Socket.IO, active-user tracking, unread notifications and an emoji keyboard. WebSocket connections and database queries are tuned for scale.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    featured: true,
    metric: 'Live',
  },
  {
    name: 'Ourmarket',
    tagline: 'E-commerce for a national bank',
    description:
      'An e-commerce platform for a Nigerian bank with a customer app, a vendor dashboard and an admin console. Secure transactions and responsive across every device.',
    stack: ['Vue.js', 'Node.js', 'MongoDB', 'Docker', 'Kubernetes', 'JWT'],
    featured: true,
    metric: '16K+ users',
  },
  {
    name: 'SPOC',
    tagline: 'Early cancer-stage detection',
    description:
      'A web and Android app that analyzes users’ responses to assess potential cancer stages, built with an NGO to improve early detection.',
    stack: ['Vue.js', 'Cordova', 'Node.js', 'MongoDB'],
    featured: true,
    metric: '10K+ users',
  },
  {
    name: 'Knock Knock',
    period: '2024',
    tagline: 'Location-aware food ordering',
    description:
      'An Android food-ordering app in Kotlin that shows nearby restaurants with 5 and 10-mile filters, backed by a custom Firebase data store.',
    stack: ['Kotlin', 'Android', 'Firebase'],
    featured: true,
    metric: 'Android',
  },
  {
    name: 'AWS Email Management',
    period: '2024',
    tagline: 'Serverless email & file pipeline',
    description:
      'An EC2-hosted UI with Lambda-triggered processing, S3 file storage and SNS email delivery.',
    stack: ['EC2', 'Lambda', 'S3', 'SNS', 'RDS'],
  },
  {
    name: 'Guardtour',
    tagline: 'IoT security-patrol monitoring',
    description:
      'Tracks security personnel in real time with IoT and produces detailed performance reports.',
    stack: ['Vue.js', 'Vuetify', 'Node.js', 'Firebase', 'IoT'],
  },
  {
    name: 'Coupon Management System',
    period: '2023',
    tagline: 'Targeted coupons with analytics',
    description:
      'Handles coupon distribution and redemption, with real-time analytics and precise targeting.',
    stack: ['Vue.js', 'Vuetify', 'Vuex'],
  },
  {
    name: 'Packet Switching',
    period: '2023',
    tagline: 'TCP & UDP client–server transfer',
    description:
      'Client–server communication over TCP and UDP on a local network, reaching 47 Mbps.',
    stack: ['TCP', 'UDP', 'Networking'],
    metric: '47 Mbps',
  },
  {
    name: 'Team Management Suite',
    tagline: 'Tasks, progress & team visibility',
    description:
      'Personal dashboards for employees and full visibility for managers, with real-time progress tracking and task reassignment.',
    stack: ['React', 'GraphQL', 'Redux', 'Node.js', 'Jest'],
  },
  {
    name: 'Listing & Bidding Platform',
    tagline: 'Location-based property bidding',
    description:
      'Property listings with smart search and live bidding for both buyers and sellers.',
    stack: ['React', 'Node.js', 'MongoDB', 'GraphQL'],
  },
];

export const SKILLS: SkillGroup[] = [
  { title: 'Back end', items: ['C#', '.NET 10', '.NET Framework 4', 'ASP.NET Core Web API', 'Node.js', 'SSRS', 'Swagger'] },
  { title: 'Front end', items: ['Angular', 'React', 'Vue.js', 'Vuetify', 'Tailwind CSS', 'TypeScript', 'HTML5', 'CSS3', 'Kotlin'] },
  { title: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Microservices', 'CI/CD', 'Firebase', 'GitHub', 'Apache Cordova'] },
  { title: 'Data', items: ['SQL Server 2025', 'SQL Server 2022', 'MongoDB', 'PostgreSQL'] },
  { title: 'Security', items: ['JWT', 'OAuth', 'Role-based access'] },
  { title: 'AI-assisted dev', items: ['Claude Code', 'Google Antigravity'] },
  { title: 'Practice', items: ['Design Patterns', 'SOLID', 'Code Reviews', 'Testing', 'Agile'] },
  { title: 'Tools', items: ['Visual Studio', 'VS Code', 'Android Studio', 'Xcode'] },
];

export const MARQUEE = [
  '.NET 10', 'Angular', 'C#', 'SQL Server', 'MongoDB', 'AWS', 'Docker', 'React', 'Vue.js',
  'Node.js', 'Microservices', 'JWT', 'Socket.IO', 'PostgreSQL', 'Kotlin', 'CI/CD',
];

export const EDUCATION = [
  {
    degree: 'M.S. Computer Science',
    school: 'University of Alabama at Birmingham',
    location: 'Birmingham, AL',
    period: '2023 — 2024',
  },
  {
    degree: 'B.E. Information Science',
    school: 'Dr. Ambedkar Institute of Technology',
    location: 'Bangalore, India',
    period: '2017 — 2020',
  },
];
