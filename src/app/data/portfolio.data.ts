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
  role: 'Software Engineer',
  location: 'Elkhart, IN',
  email: 'vijeth1410@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/vijeth-v/',
  github: 'https://github.com/Vijeth-V',
  // Google Drive file shared as "Anyone with the link". The uc?export=download form starts the
  // download straight away; to update the resume, use Drive's "Manage versions" so this ID stays the same.
  resume: 'https://drive.google.com/uc?export=download&id=14O_VelPZWMyF2Mc-WG3XqB2JvD91fvrN',
  headline: 'I turn legacy systems into clean, maintainable platforms, and own features from database design to production.',
  intro:
    'Software engineer with 6+ years designing, building and modernizing secure, scalable SaaS platforms across utility billing, fintech and healthcare, with C# .NET 10, ASP.NET Core, Angular, SQL Server, MongoDB, AWS and Docker.',
  about: [
    'Right now I am leading the transformation of a legacy .NET Framework 4.x platform into a SOLID-based, microservice-style architecture on .NET 10 and ASP.NET Core, moving business-critical billing, payments and accounting modules one at a time with zero downtime.',
    'I have worked across the full payment lifecycle, from Chase credit card and ACH processing with automated retries to a recurring autopay system that ended manual monthly billing. Day to day that means JWT authentication, role-based access control, RESTful API design, ETL pipelines and SQL Server tuning.',
    'Before that I shipped e-commerce for a national bank, a health-tech app with 10,000+ users, serverless AWS tooling and a Vue.js platform serving 350+ clients. Lately I build with AI-assisted tools such as Claude Code and Google Antigravity, which leaves more time for architecture, code review and the details users notice.',
  ],
  stats: [
    { value: '6+', label: 'Years shipping production software' },
    { value: 'Zero', label: 'Downtime across module migrations' },
    { value: '<250ms', label: 'API response at billing-day peak' },
    { value: '11K', label: 'Meter reads processed every 3 min' },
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
      'Leading the modernization of the legacy .NET Framework 4.x AnCenergy utility-billing SaaS platform into a SOLID-based, microservice-style architecture on .NET 10, with zero downtime.',
    metrics: [
      { value: '300 rpm', label: 'at <250ms' },
      { value: '11K', label: 'reads / 3 min' },
      { value: '40%', label: 'storage reclaimed' },
    ],
    highlights: [
      'Building domain-aligned ASP.NET Core controllers for Billing, Payments, Accounting & General Ledger, Sales Onboarding and AI Reads Middleware, layered over existing stored-procedure logic with dependency injection so modules migrate one at a time with zero downtime.',
      'Integrated the Chase Payment Gateway REST API into the .NET 10 Payments (PAM) controller for credit card and ACH transactions, with a retry mechanism that resubmits payments failed by timeouts or transient gateway errors and full status tracking in SQL Server 2022.',
      'Engineered the recurring autopay system: new SQL Server tables and stored procedures for payment profiles, autopay setup and enrollment, so accounting staff charge saved payment methods every month with no manual processing.',
      'Implemented JWT authentication and authorization with token-validation middleware and role-based access control across every new .NET 10 API, replacing the legacy security model.',
      'Built the AI Reads Middleware controller to ingest meter reads from the NextCentury API, logging raw payloads in MongoDB and running an ETL pipeline into SQL Server: 11,000 reads every 3 minutes.',
      'Optimized the APIs for billing-due-date spikes with async/await, pagination and indexed query tuning, sustaining 300 requests per minute (about 25 concurrent users) at under 250 ms.',
      'Retired 300+ obsolete backup and unused tables and stored procedures in 3 phased releases with regression testing after each, reclaiming 40% of storage with no production impact.',
      'Integrated the UPS Shipping REST API through a dedicated .NET 10 controller to automate shipment creation and keep tracking and delivery status in sync.',
      'Migrated legacy Crystal Reports to SQL Server Reporting Services (SSRS) while maintaining the production SaaS and desktop applications.',
    ],
    stack: ['.NET 10', 'ASP.NET Core', 'C#', 'SQL Server 2022', 'MongoDB', 'JWT', 'Chase Payments', 'SSRS', 'REST'],
  },
  {
    role: 'Software Developer',
    company: 'One Community Global',
    location: 'San Gabriel, CA',
    period: 'May 2024 — Apr 2025',
    summary:
      'Delivered features, enhancements and fixes for proprietary software serving 350+ clients, as part of an international engineering team.',
    metrics: [
      { value: '350+', label: 'clients' },
      { value: '30+', label: 'PRs / week' },
      { value: '25+', label: 'UI defects fixed' },
    ],
    highlights: [
      'Shipped 30+ pull requests weekly with an international team using Node.js, Express.js, Mongoose, Vue.js and Redux.',
      'Containerized the front-end and back-end applications with Docker, giving the whole team consistent environments, simpler local setup and smoother deployments.',
      'Diagnosed and resolved 25+ UI defects across browsers, screen sizes and devices, making the Vue.js app more reliable for clients and internal users.',
      'Led a team QA effort on the Highest Good Network app across screen resolutions and light/dark modes, finding and fixing layout and theming issues.',
    ],
    stack: ['Node.js', 'Express', 'Mongoose', 'Vue.js', 'Redux', 'Docker'],
  },
  {
    role: 'Software Developer',
    company: 'University of Alabama at Birmingham',
    location: 'Birmingham, AL',
    period: 'Jan 2024 — Apr 2024',
    summary:
      'Built a cloud-hosted, event-driven system on AWS that gave university staff one place to track and organize email and file submissions.',
    metrics: [
      { value: 'AWS', label: 'serverless' },
      { value: 'EC2', label: 'hosted app' },
    ],
    highlights: [
      'Designed and deployed a web application on Amazon EC2 for submitting and managing email IDs and file attachments.',
      'Built an event-driven serverless backend with AWS Lambda that stores email data in AWS databases and attachments in Amazon S3, removing manual data handling.',
      'Automated email notifications with AWS SNS, and worked with cross-functional teams to fix bugs and ship features across internal university systems.',
    ],
    stack: ['AWS EC2', 'Lambda', 'S3', 'SNS'],
  },
  {
    role: 'Senior Software Developer',
    company: 'CloudMpower Technologies',
    location: 'Bangalore, India',
    period: 'Mar 2021 — Apr 2023',
    summary:
      'Architected and delivered a nationwide e-commerce platform for a Nigerian bank on microservices and containers, onboarding 16,000+ customers at launch.',
    metrics: [
      { value: '16K+', label: 'customers at launch' },
      { value: '1K+', label: 'req / min' },
      { value: '+7%', label: 'page speed' },
    ],
    highlights: [
      'Built vendor registration, product and service catalogs and secure ID verification, with payment gateway integration for safe end-to-end transactions.',
      'Engineered the Node.js back end and REST APIs on MongoDB, handling 1,000+ requests per minute with server-side caching that cut load times under peak traffic.',
      'Built the Vue.js vendor dashboard with REST API and payment gateway integration, and refactored the company’s NPM API component to ES6 with a centralized Vuex store.',
      'Containerized the CI/CD pipeline with Docker, and improved page load speed by 7% through Lighthouse audits, pagination, asset cleanup and web caching.',
    ],
    stack: ['Vue.js', 'Vuex', 'Node.js', 'MongoDB', 'Docker', 'Microservices'],
  },
  {
    role: 'Software Developer',
    company: 'CloudMpower Technologies',
    location: 'Bangalore, India',
    period: 'Feb 2020 — Feb 2021',
    summary:
      'Built a cross-platform web and Android app for cancer stage detection, rolled out with an NGO.',
    metrics: [
      { value: '10K+', label: 'active users' },
      { value: '15%', label: 'better early detection' },
      { value: '20%', label: 'faster dev cycles' },
    ],
    highlights: [
      'Developed the app with Vue.js, Apache Cordova, REST APIs and MongoDB, scaling to 10,000+ active users within six months of launch.',
      'Partnered with an NGO on the rollout and defined the app’s UI/UX standards, helping improve early cancer detection rates by 15%.',
      'Set up a Docker-based CI/CD pipeline with Git to deploy on DigitalOcean, and built a Cypress end-to-end suite that automated regression testing and sped up development cycles by 20%.',
    ],
    stack: ['Vue.js', 'Cordova', 'MongoDB', 'Docker', 'Cypress'],
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'ConnecTalk',
    period: 'Oct 2024 — Apr 2025',
    tagline: 'Real-time chat application',
    description:
      'Real-time chat with user authentication, Socket.IO messaging, active-user tracking and unread-message notifications. WebSocket connections and database queries are tuned for performance; deployed on Vercel and Render.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    featured: true,
    metric: 'Live',
  },
  {
    name: 'Knock Knock',
    period: 'May — Aug 2024',
    tagline: 'Location-aware food ordering',
    description:
      'An Android food-ordering app in Kotlin that uses location services to show nearby restaurants, with search filters for 5 and 10-mile ranges. With no open-source restaurant API available, I built a custom Firebase data store behind it.',
    stack: ['Kotlin', 'Android', 'Firebase'],
    featured: true,
    metric: 'Android',
  },
  {
    name: 'Ourmarket',
    tagline: 'E-commerce for a national bank',
    description:
      'A nationwide e-commerce platform for a Nigerian bank: customer app, Vue.js vendor dashboard and admin console, with secure ID verification and payment gateway integration on microservices and containers.',
    stack: ['Vue.js', 'Node.js', 'MongoDB', 'Docker', 'Microservices'],
    featured: true,
    metric: '16K+ users',
  },
  {
    name: 'SPOC',
    tagline: 'Early cancer-stage detection',
    description:
      'A cross-platform web and Android app that assesses potential cancer stages from users’ responses, rolled out with an NGO and credited with a 15% improvement in early detection.',
    stack: ['Vue.js', 'Cordova', 'Node.js', 'MongoDB'],
    featured: true,
    metric: '10K+ users',
  },
  {
    name: 'AWS Email Management',
    period: '2024',
    tagline: 'Serverless email & file pipeline',
    description:
      'An EC2-hosted UI with Lambda-triggered processing, S3 file storage and SNS email delivery.',
    stack: ['EC2', 'Lambda', 'S3', 'SNS'],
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
  { title: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Containers', 'Microservices', 'CI/CD', 'Firebase', 'GitHub', 'Apache Cordova'] },
  { title: 'Data', items: ['SQL Server 2025', 'SQL Server 2022', 'MongoDB', 'PostgreSQL', 'ETL pipelines'] },
  { title: 'Security & payments', items: ['JWT', 'OAuth', 'Role-based access control', 'Chase card & ACH', 'Recurring autopay'] },
  { title: 'AI-assisted dev', items: ['Claude Code', 'Google Antigravity'] },
  { title: 'Practice', items: ['SOLID', 'Design Patterns', 'MVC', 'Coding Standards', 'Code Reviews', 'Source Control', 'Testing'] },
  { title: 'Tools', items: ['Visual Studio', 'VS Code', 'Android Studio', 'Xcode'] },
];

export const MARQUEE = [
  '.NET 10', 'ASP.NET Core', 'Angular', 'C#', 'SQL Server', 'Payments', 'MongoDB', 'AWS', 'Docker',
  'React', 'Vue.js', 'Node.js', 'Microservices', 'JWT', 'ETL', 'PostgreSQL', 'CI/CD',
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
