export interface MinistryItem {
  id: string;
  title: string;
  focus: string;
  schedule: string;
  description: string;
}

export interface EventItem {
  id: string;
  date: string;
  title: string;
  location: string;
  summary: string;
}

export interface ResourceItem {
  id: string;
  category: string;
  title: string;
  summary: string;
}

export interface SearchEntry {
  id: string;
  title: string;
  category: string;
  snippet: string;
  action: { type: 'section'; target: string } | { type: 'modal'; modal: ModalKey };
}

export type ModalKey =
  | 'donate'
  | 'partner'
  | 'ministries'
  | 'contact'
  | 'search'
  | 'events'
  | 'resources'
  | 'privacy'
  | 'terms';

export const LOGO_ASSET_PATH = '/assets/aistudio/grok_1797948166317_65e0f5ad.jpg';

export const MINISTRIES: MinistryItem[] = [
  {
    id: 'worship',
    title: 'Worship & Global Fellowship',
    focus: 'Weekly gatherings & prayer networks',
    schedule: 'Sundays · 10:00 AM',
    description:
      'Reverent worship services, scripture reading, and regional prayer circles strengthening unity across congregations.',
  },
  {
    id: 'leadership',
    title: 'Pastoral & Leadership Institute',
    focus: 'Equipping mentors & church leaders',
    schedule: 'Quarterly cohorts',
    description:
      'Practical biblical training, theological study, and mentorship programs designed to support emerging and veteran leaders.',
  },
  {
    id: 'family',
    title: 'Family & Youth Discipleship',
    focus: 'Generational heritage & care',
    schedule: 'Fridays · 6:30 PM',
    description:
      'Structured mentorship, Bible study cohorts, and family counseling resources helping households remain rooted in faith.',
  },
  {
    id: 'outreach',
    title: 'Compassionate Relief & Missions',
    focus: 'Community aid & education',
    schedule: 'Year-round initiatives',
    description:
      'Local food security drives, educational scholarships, clean-water grants, and mission partnerships across underserved regions.',
  },
];

export const UPCOMING_EVENTS: EventItem[] = [
  {
    id: 'convocation',
    date: 'February 14–16, 2027',
    title: 'Annual Global Heritage Convocation',
    location: 'Main Sanctuary & Livestream',
    summary:
      'Three days of worship, doctrinal forums, leadership workshops, and fellowship with partner congregations.',
  },
  {
    id: 'stewardship-forum',
    date: 'April 8, 2027',
    title: 'Partners & Stewardship Briefing',
    location: 'Online Briefing Room',
    summary:
      'Annual financial transparency review, field reports from outreach teams, and upcoming grant priorities.',
  },
  {
    id: 'youth-retreat',
    date: 'July 22–25, 2027',
    title: 'Next-Generation Discipleship Retreat',
    location: 'Heritage Retreat Center',
    summary:
      'Focused scripture study, mentoring dialogues, and community service projects for young adults and students.',
  },
];

export const RESOURCES: ResourceItem[] = [
  {
    id: 'statement-of-faith',
    category: 'Doctrine',
    title: 'Statement of Faith & Heritage Foundations',
    summary: 'Core biblical convictions guiding our congregations, teaching, and leadership.',
  },
  {
    id: 'annual-report',
    category: 'Stewardship',
    title: '2026 Stewardship & Impact Report',
    summary: 'Summary of donations, partner initiatives, grant disbursements, and field outcomes.',
  },
  {
    id: 'discipleship-guide',
    category: 'Study',
    title: 'Foundations of Discipleship Handbook',
    summary: 'A 12-week reading and discussion guide for small groups, families, and new believers.',
  },
];

export const DONATION_DESIGNATIONS = [
  'General Global Mission',
  'Pastoral & Leadership Training',
  'Compassionate Relief & Outreach',
  'Heritage Preservation & Education',
] as const;

export const DONATION_AMOUNTS = [25, 50, 100, 250] as const;

export const SEARCH_ENTRIES: SearchEntry[] = [
  {
    id: 's-heritage',
    title: 'Our Heritage & Purpose',
    category: 'About Us',
    snippet: 'A legacy of faith, discipleship, theological foundations, and global service.',
    action: { type: 'section', target: 'about' },
  },
  {
    id: 's-vision',
    title: 'Our Vision',
    category: 'Vision & Mission',
    snippet: 'A worldwide community anchored in faith experiencing spiritual growth and unity.',
    action: { type: 'section', target: 'vision-mission' },
  },
  {
    id: 's-mission',
    title: 'Our Mission',
    category: 'Vision & Mission',
    snippet: 'Preserve spiritual heritage, equip global leaders, and extend compassionate outreach.',
    action: { type: 'section', target: 'vision-mission' },
  },
  {
    id: 's-donations',
    title: 'Donations',
    category: 'How We Get Funded',
    snippet: 'Individual and recurring contributions fueling worship and outreach worldwide.',
    action: { type: 'section', target: 'funding' },
  },
  {
    id: 's-partnerships',
    title: 'Partnerships',
    category: 'How We Get Funded',
    snippet: 'Strategic collaboration with churches, ministries, and community organizations.',
    action: { type: 'section', target: 'funding' },
  },
  {
    id: 's-grants',
    title: 'Grants',
    category: 'How We Get Funded',
    snippet: 'Charitable trusts and foundations funding education and humanitarian relief.',
    action: { type: 'section', target: 'funding' },
  },
  {
    id: 's-ministries',
    title: 'Ministries Directory',
    category: 'Ministries',
    snippet: 'Worship, Pastoral Institute, Family & Youth Discipleship, Relief & Missions.',
    action: { type: 'modal', modal: 'ministries' },
  },
  {
    id: 's-events',
    title: 'Upcoming Events & Convocations',
    category: 'Events',
    snippet: 'Annual Global Heritage Convocation, Stewardship Briefing, and Youth Retreat.',
    action: { type: 'modal', modal: 'events' },
  },
  {
    id: 's-resources',
    title: 'Resources & Stewardship Reports',
    category: 'Resources',
    snippet: 'Statement of Faith, Annual Report, and Discipleship Study Handbook.',
    action: { type: 'modal', modal: 'resources' },
  },
  {
    id: 's-donate-modal',
    title: 'Donate Now',
    category: 'Giving',
    snippet: 'Make a one-time or monthly contribution to support the mission.',
    action: { type: 'modal', modal: 'donate' },
  },
  {
    id: 's-partner-modal',
    title: 'Become a Partner',
    category: 'Partnerships',
    snippet: 'Submit a ministry, church, or institutional partnership inquiry.',
    action: { type: 'modal', modal: 'partner' },
  },
  {
    id: 's-contact',
    title: 'Contact & Prayer Requests',
    category: 'Contact',
    snippet: 'Reach our office at info@christheritage.org or +1 (800) 555-0190.',
    action: { type: 'modal', modal: 'contact' },
  },
];
