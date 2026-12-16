/**
 * The site's pages, in header order. The header, the home page's index, the "Next" link at the
 * bottom of each page, the routes and each page's title and search/share description all come
 * from this list.
 */
export interface Page {
  path: string;
  label: string;
  /** Number shown before the label, matching each page's heading. */
  idx: string;
  /** One line for the home page's index. */
  blurb: string;
  /** Search-result and link-preview description. */
  description: string;
}

export const SITE_TITLE = 'Vijeth Portfolio';

export const HOME_DESCRIPTION =
  'Vijeth Venkatesha is a software engineer with 6+ years building and modernizing secure SaaS for utility billing, fintech and healthcare with .NET 10, Angular, SQL Server and AWS.';
export const HOME_SHARE_DESCRIPTION =
  'Software engineer: .NET 10, Angular, SQL Server and AWS. I modernize legacy platforms into secure, scalable SaaS for utility billing, fintech and healthcare.';

export const PAGES: Page[] = [
  {
    path: 'about',
    label: 'About',
    idx: '01',
    blurb: 'Who I am, what I’m working on now, and where I studied.',
    description:
      'About Vijeth Venkatesha, a software engineer in Elkhart, Indiana: background, current work modernizing a .NET billing platform, and education.',
  },
  {
    path: 'experience',
    label: 'Experience',
    idx: '02',
    blurb: 'Five roles over six years, from Bangalore to Indiana.',
    description:
      'Six years of software engineering across five roles: .NET 10 modernization and payments at Genius Tech Solutions, Node.js and Vue.js platforms, and AWS serverless apps.',
  },
  {
    path: 'work',
    label: 'Work',
    idx: '03',
    blurb: 'Real-time apps, fintech, health-tech and cloud tooling.',
    description:
      'Selected projects by Vijeth Venkatesha: real-time apps, fintech, health-tech and cloud tooling, from first commit to production.',
  },
  {
    path: 'skills',
    label: 'Skills',
    idx: '04',
    blurb: 'The languages, frameworks and cloud tools I reach for.',
    description:
      'The languages, frameworks, databases and cloud tools Vijeth Venkatesha works with, across .NET, JavaScript, SQL Server, MongoDB, AWS and Docker.',
  },
  {
    path: 'contact',
    label: 'Contact',
    idx: '05',
    blurb: 'Have a role or a project in mind? Let’s talk.',
    description: 'Contact Vijeth Venkatesha about a software engineering role or project.',
  },
];
