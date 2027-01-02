export interface WhatWeDoItem {
  id: string;
  title: string;
  scripture: string;
  description: string;
}

export interface OutreachItem {
  id: string;
  title: string;
  focus: string;
  summary: string;
}

export interface ScriptureAnchor {
  id: string;
  reference: string;
  theme: string;
  text: string;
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
  | 'explore'
  | 'privacy'
  | 'terms';

export interface ExplorePhotoItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  objectPositionClass: string;
}

export const EXPLORE_GALLERY_PHOTOS: ExplorePhotoItem[] = [
  {
    id: 'explore-01',
    src: '/assets/explore/explore-01.jpg',
    title: 'Ministry & National Impact',
    caption: 'Rev. Dr. Jerry J. Okoye — kingdom leadership and service.',
    objectPositionClass: 'object-[center_18%]',
  },
  {
    id: 'explore-02',
    src: '/assets/explore/explore-02.jpg',
    title: 'Service & Dedication',
    caption: 'Pastor Sa’amo Shagbaor James in joyful service.',
    objectPositionClass: 'object-[center_18%]',
  },
  {
    id: 'explore-03',
    src: '/assets/explore/explore-03.jpg',
    title: 'Herald of Hope',
    caption: 'Proclaiming the message of faith and restoration.',
    objectPositionClass: 'object-center',
  },
  {
    id: 'explore-04',
    src: '/assets/explore/explore-04.jpg',
    title: 'Pastor John Wanda',
    caption: 'Spiritual Father — School of the Spirit Prophetic and Prayer Ministry.',
    objectPositionClass: 'object-[center_16%]',
  },
  {
    id: 'explore-05',
    src: '/assets/explore/explore-05.jpg',
    title: 'Rev. Dr. Jerry J. Okoye',
    caption: 'Honouring kingdom voices and fellowship.',
    objectPositionClass: 'object-[center_16%]',
  },
  {
    id: 'explore-06',
    src: '/assets/explore/explore-06.jpg',
    title: 'Ministry Fellowship',
    caption: 'Walking in unity, spiritual heritage, and mutual honour.',
    objectPositionClass: 'object-[center_18%]',
  },
  {
    id: 'explore-07',
    src: '/assets/explore/explore-07.jpg',
    title: 'Care & Compassion',
    caption: 'Sharing Christlike love with children and families (James 1:27).',
    objectPositionClass: 'object-[center_20%]',
  },
  {
    id: 'explore-08',
    src: '/assets/explore/explore-08.jpg',
    title: 'Worship & Preaching',
    caption: 'Pastor John Wanda ministering the Word from the pulpit.',
    objectPositionClass: 'object-[center_18%]',
  },
  {
    id: 'explore-09',
    src: '/assets/explore/explore-09.jpg',
    title: 'Children & Community Outreach',
    caption: 'Reaching the next generation with hope and practical support.',
    objectPositionClass: 'object-[center_24%]',
  },
  {
    id: 'explore-10',
    src: '/assets/explore/explore-10.jpg',
    title: 'Word & Praise',
    caption: 'Grounded in Scripture, worship, and joyful fellowship.',
    objectPositionClass: 'object-[center_18%]',
  },
];

export const LOGO_ASSET_PATH = '/assets/chi/logo.jpg';

export const DEMO_MEDIA_ASSETS = {
  heroCongregation: '/assets/chi/hero-worship.jpg',
  heritageCommunity: '/assets/chi/heritage-outreach.jpg',
  visionerPortrait: '/assets/chi/visioner-saamo.jpg',
  mentorPortrait: '/assets/chi/mentor-wanda.jpg',
  galleryWorship: '/assets/chi/gallery-worship.jpg',
  galleryPrayer: '/assets/chi/gallery-prayer.jpg',
  galleryFellowship: '/assets/chi/gallery-fellowship.jpg',
  galleryChildren: '/assets/chi/gallery-children.jpg',
  galleryPreaching: '/assets/chi/gallery-preaching.jpg',
} as const;

export interface BankAccountInfo {
  id: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export const ORGANIZATION_INFO = {
  name: 'Christ Heritage International',
  acronym: 'CHI',
  identity: 'Pentecostal-based faith body of Christ',
  visioner: "Pastor Sa'amo Shagbaor James",
  spiritualFather: 'Pastor John Wanda',
  spiritualFatherMinistry: 'School of the Spirit Prophetic and Prayer Ministry',
  spiritualFatherLocation: 'Wukari, Taraba State, Nigeria',
  spiritualCoveringFull:
    'School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria',
  phoneDisplay: '08169220071',
  phoneHref: 'tel:+2348169220071',
  whatsappDisplay: '08125992862',
  whatsappNumberE164: '2348125992862',
  whatsappHref: 'https://wa.me/2348125992862',
  socials: {
    facebookPage: 'Christ Heritage International',
    facebookAccount: "James Sa'amo",
    instagramHandle: '@jamessaamo',
    instagramHref: 'https://www.instagram.com/jamessaamo/',
  },
  bankAccount: {
    accountName: "SA'AMO JAMES",
    bankName: 'Zenith Bank',
    accountNumber: '4212103773',
  },
  bankAccounts: [
    {
      id: 'zenith',
      bankName: 'Zenith Bank',
      accountNumber: '4212103773',
      accountName: "SA'AMO JAMES",
    },
    {
      id: 'opay',
      bankName: 'OPay',
      accountNumber: '8169220071',
      accountName: "Sa'amo Shagbaor James",
    },
    {
      id: 'moniepoint',
      bankName: 'Moniepoint',
      accountNumber: '8169220071',
      accountName: "Sa'amo Shagbaor James",
    },
  ] as BankAccountInfo[],
} as const;

export const PARTNER_GROUPS = [
  'Individuals',
  'Individual Christians',
  'Christian Student Fellowship in every institution of learning',
  'Prayer Groups',
  'Business Men and Women',
  'Professionals',
  'Other Body of Christ',
] as const;

export const PARTNERSHIP_AREAS = [
  'In Prayers',
  'Human Resource Recruitment',
  'Training',
  'Financial and Material Support',
  'Outreaches (Orphanage homes, Rural Areas, less privileged, schools, fellowships, and other body of Christ)',
] as const;

export const WHAT_WE_DO_ITEMS: WhatWeDoItem[] = [
  {
    id: 'equip',
    title: "Equipping God's People",
    scripture: '1 Corinthians 2:12 · Ephesians 4:7–8',
    description:
      "Using the spiritual gift and truth given to us by God to equip His people to do His work and build up the church, the body of Christ.",
  },
  {
    id: 'unity-maturity',
    title: 'Unity & Maturity in Christ',
    scripture: 'Ephesians 4:13',
    description:
      'Guiding believers into the unity of the faith and knowledge of the Son of God, unto a perfect man, unto the measure of the stature of the fulness of Christ.',
  },
  {
    id: 'growth-favour',
    title: 'Growth in Wisdom & Favour',
    scripture: 'Luke 2:52',
    description:
      'Nurturing believers to increase and grow just as Jesus Christ grew—in wisdom, stature, and favour in the sight of God and man.',
  },
  {
    id: 'christlike-care',
    title: 'Living as Christlike',
    scripture: 'James 1:27',
    description:
      'Practicing pure and genuine religion by caring for orphans and widows in their distress and refusing to let the world corrupt us.',
  },
];

export const OUTREACH_FOCUS_AREAS: OutreachItem[] = [
  {
    id: 'orphanages',
    title: 'Orphanage Homes & Widows',
    focus: 'James 1:27',
    summary:
      'Compassionate care, material support, and fellowship extended to orphans and widows in their distress.',
  },
  {
    id: 'rural',
    title: 'Rural Areas & Less Privileged',
    focus: 'Mark 16:15',
    summary:
      'Taking the gospel, practical assistance, and sustained prayer outreach to rural communities and underserved families.',
  },
  {
    id: 'schools',
    title: 'Schools & Student Fellowships',
    focus: '1 Corinthians 2:12',
    summary:
      'Partnering with Christian Student Fellowships across every institution of learning for mentorship, truth, and discipleship.',
  },
  {
    id: 'body-of-christ',
    title: 'Prayer Groups & Other Body of Christ',
    focus: 'Ephesians 4:7–8 · Ephesians 4:13',
    summary:
      'Collaborating with prayer groups, churches, and fellow ministries to strengthen the entire body of Christ.',
  },
];

export const SCRIPTURE_ANCHORS: ScriptureAnchor[] = [
  {
    id: 'luke-2-52',
    reference: 'Luke 2:52',
    theme: 'Foundational Growth & Ministry Anchor',
    text: 'Increasing and growing just like Jesus Christ grew—in wisdom and stature, and in favour in the sight of God and man.',
  },
  {
    id: '1-cor-2-12',
    reference: '1 Corinthians 2:12',
    theme: 'Spiritual Gift & Inheritance',
    text: 'Showing and reflecting Jesus Christ with the help of the spiritual gift and truth received as part of our inheritance in Christ.',
  },
  {
    id: 'eph-4-7-8',
    reference: 'Ephesians 4:7–8',
    theme: 'Measure of the Gift of Christ',
    text: 'Living as Jesus Christ with the help of the grace God has given to us, according to the measure of the gift of Christ.',
  },
  {
    id: 'heb-10-7',
    reference: 'Hebrews 10:7',
    theme: 'Calling, Name, Vision, Aim & Mission',
    text: "The scripture concerning the Visioner's life and godliness from which he received the ministry's name, vision, aim, and mission.",
  },
  {
    id: 'eph-4-13',
    reference: 'Ephesians 4:13',
    theme: 'Measure of the Fulness of Christ',
    text: '“Till we all come in the unity of the faith, and of the knowledge of the Son of God, unto a perfect man, unto the measure of the stature of the fulness of Christ.”',
  },
  {
    id: 'james-1-27',
    reference: 'James 1:27',
    theme: 'Living as Christlike',
    text: '“Pure and genuine religion in the sight of God the Father means caring for orphans and widows in their distress and refusing to let the world corrupt us.”',
  },
  {
    id: 'mark-16-15',
    reference: 'Mark 16:15',
    theme: 'The Great Commission',
    text: 'Gifts and donations from partners, family, friends, individuals, and churches sharing a burden for the fulfillment of the Great Commission.',
  },
  {
    id: 'rev-3-8',
    reference: 'Revelation 3:8',
    theme: 'Financial Partnership Promise',
    text: '“Your partnership not only financially is an eternal investment with eternal and physical rewards.”',
  },
];

export const SEARCH_ENTRIES: SearchEntry[] = [
  {
    id: 's-heritage',
    title: 'Our Heritage & Purpose',
    category: 'About Us',
    snippet:
      "Founded by God through Pastor Sa'amo Shagbaor James in Luke 2:52 and Hebrews 10:7, Pentecostal-based faith body of Christ.",
    action: { type: 'section', target: 'about' },
  },
  {
    id: 's-visioner',
    title: "Pastor Sa'amo Shagbaor James — Visioner",
    category: 'Leadership',
    snippet:
      "God's servant through whom Christ Heritage International (CHI) was founded, walking in Luke 2:52, 1 Corinthians 2:12, Ephesians 4:7–8, and Hebrews 10:7.",
    action: { type: 'section', target: 'about' },
  },
  {
    id: 's-spiritual-father',
    title: 'Pastor John Wanda — Spiritual Father',
    category: 'Spiritual Covering',
    snippet:
      'School of the Spirit Prophetic and Prayer Ministry, Wukari, Taraba State, Nigeria.',
    action: { type: 'section', target: 'about' },
  },
  {
    id: 's-vision',
    title: 'Our Vision',
    category: 'Vision & Mission',
    snippet:
      'Showing and reflecting Jesus Christ with the spiritual gift of 1 Corinthians 2:12 and grace of Ephesians 4:7–8.',
    action: { type: 'section', target: 'vision-mission' },
  },
  {
    id: 's-mission',
    title: 'Our Mission',
    category: 'Vision & Mission',
    snippet:
      'Increase and grow in wisdom, stature, and favour (Luke 2:52) unto the measure of the stature of the fulness of Christ (Ephesians 4:13).',
    action: { type: 'section', target: 'vision-mission' },
  },
  {
    id: 's-james-1-27',
    title: 'Living as Christlike — James 1:27',
    category: 'Scripture Foundation',
    snippet:
      'Pure and genuine religion in the sight of God the Father means caring for orphans and widows in their distress and refusing to let the world corrupt us.',
    action: { type: 'section', target: 'vision-mission' },
  },
  {
    id: 's-gallery',
    title: 'Ministry Photo Gallery',
    category: 'Gallery',
    snippet:
      'Moments from worship, outreach, fellowship, and ministry gatherings at Christ Heritage International.',
    action: { type: 'section', target: 'gallery' },
  },
  {
    id: 's-explore',
    title: 'Explore Photo Archive',
    category: 'Gallery',
    snippet:
      'Browse all 10 photographs from outreach, leadership, fellowship, worship, and ministry gatherings.',
    action: { type: 'modal', modal: 'explore' },
  },
  {
    id: 's-what-we-do',
    title: 'What We Do',
    category: 'Ministry Focus',
    snippet:
      "Using the spiritual gift and truth (1 Corinthians 2:12, Ephesians 4:7–8) to equip God's people and build up the church, the body of Christ.",
    action: { type: 'modal', modal: 'ministries' },
  },
  {
    id: 's-who-partner',
    title: 'Who We Partner With',
    category: 'Partnership',
    snippet:
      'Individuals, Individual Christians, Christian Student Fellowship, Prayer Groups, Business Men and Women, Professionals, Other Body of Christ.',
    action: { type: 'section', target: 'partnership' },
  },
  {
    id: 's-areas-partner',
    title: 'Areas of Partnership',
    category: 'Partnership',
    snippet:
      'In Prayers, Human Resource Recruitment, Training, Financial and Material Support, Outreaches (Orphanage homes, Rural Areas, less privileged, schools, fellowships).',
    action: { type: 'section', target: 'partnership' },
  },
  {
    id: 's-bank',
    title: 'Financial Contributions — Zenith Bank, OPay & Moniepoint',
    category: 'How We Are Funded',
    snippet:
      "Zenith Bank: 4212103773 (SA'AMO JAMES) · OPay: 8169220071 (Sa'amo Shagbaor James) · Moniepoint: 8169220071 (Sa'amo Shagbaor James) · Revelation 3:8.",
    action: { type: 'modal', modal: 'donate' },
  },
  {
    id: 's-funding',
    title: 'How We Are Funded',
    category: 'How We Are Funded',
    snippet:
      'Pentecostal-based faith body of Christ sustained by God through Luke 2:52 and gifts of partners, family, and friends (Mark 16:15).',
    action: { type: 'section', target: 'funding' },
  },
  {
    id: 's-outreaches',
    title: 'Outreaches & Impact Areas',
    category: 'Outreaches',
    snippet:
      'Orphanage homes, widows, rural areas, less privileged, schools, student fellowships, and other body of Christ.',
    action: { type: 'modal', modal: 'events' },
  },
  {
    id: 's-scriptures',
    title: 'All Guiding Scriptures',
    category: 'Scriptures',
    snippet:
      'Luke 2:52, 1 Corinthians 2:12, Ephesians 4:7–8, Hebrews 10:7, Ephesians 4:13, James 1:27, Mark 16:15, Revelation 3:8.',
    action: { type: 'modal', modal: 'resources' },
  },
  {
    id: 's-partner-modal',
    title: 'Specify How to Partner',
    category: 'Partnership',
    snippet:
      'Submit your Name, Address, Phone Number, partnership area, and how you would like to partner.',
    action: { type: 'modal', modal: 'partner' },
  },
  {
    id: 's-contact',
    title: 'Contact, Prayer & Social Media',
    category: 'Contact',
    snippet:
      "Phone: 08169220071 · WhatsApp: 08125992862 · Facebook Page: Christ Heritage International · Facebook: James Sa'amo · Instagram: @jamessaamo.",
    action: { type: 'modal', modal: 'contact' },
  },
];

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${ORGANIZATION_INFO.whatsappNumberE164}?text=${encodeURIComponent(message)}`;
}
