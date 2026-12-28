import test from 'node:test';
import assert from 'node:assert/strict';
import { getCopy, LOCALE_OPTIONS } from './i18n';
import {
  ORGANIZATION_INFO,
  PARTNER_GROUPS,
  PARTNERSHIP_AREAS,
  SCRIPTURE_ANCHORS,
  SEARCH_ENTRIES,
} from '../data/siteContent';

test('all declared locales provide complete headline, nav, leadership, partnership, and funding strings', () => {
  for (const option of LOCALE_OPTIONS) {
    const copy = getCopy(option.code);
    assert.ok(copy.hero.titleAccent.length > 0);
    assert.ok(copy.nav.donateNow.length > 0);
    assert.ok(copy.heritage.visionerName.includes("Sa'amo Shagbaor James"));
    assert.ok(copy.heritage.spiritualFatherName.includes('John Wanda'));
    assert.ok(copy.heritage.spiritualFatherMeta.includes('Wukari'));
    assert.ok(copy.heritage.spiritualFatherMeta.includes('Nigeria'));
    assert.equal(copy.visionMission.visionBullets.length, 3);
    assert.ok(copy.visionMission.missionParagraph2.length > 0);
    assert.ok(copy.gallery.heading.length > 0);
    assert.ok(copy.visionMission.christlikeQuote.length > 0);
    assert.ok(copy.partnership.whatWeDoBody.length > 0);
    assert.ok(copy.funding.financialPromiseQuote.length > 0);
    assert.ok(copy.funding.bannerCta.length > 0);
  }
});

test('real organization data matches updated ministry details and banking accounts', () => {
  assert.equal(ORGANIZATION_INFO.name, 'Christ Heritage International');
  assert.equal(ORGANIZATION_INFO.acronym, 'CHI');
  assert.equal(ORGANIZATION_INFO.visioner, "Pastor Sa'amo Shagbaor James");
  assert.equal(ORGANIZATION_INFO.spiritualFather, 'Pastor John Wanda');
  assert.equal(
    ORGANIZATION_INFO.spiritualFatherMinistry,
    'School of the Spirit Prophetic and Prayer Ministry'
  );
  assert.equal(ORGANIZATION_INFO.spiritualFatherLocation, 'Wukari, Taraba State, Nigeria');
  assert.equal(ORGANIZATION_INFO.bankAccounts.length, 3);
  assert.equal(ORGANIZATION_INFO.bankAccount.accountName, "SA'AMO JAMES");
  assert.equal(ORGANIZATION_INFO.bankAccount.bankName, 'Zenith Bank');
  assert.equal(ORGANIZATION_INFO.bankAccount.accountNumber, '4212103773');
  assert.equal(ORGANIZATION_INFO.socials.facebookPage, 'Christ Heritage International');
  assert.equal(ORGANIZATION_INFO.socials.facebookAccount, "James Sa'amo");
  assert.equal(ORGANIZATION_INFO.socials.instagramHandle, '@jamessaamo');
  assert.equal(ORGANIZATION_INFO.phoneDisplay, '08169220071');
  assert.equal(ORGANIZATION_INFO.whatsappDisplay, '08125992862');
  assert.equal(PARTNER_GROUPS.length, 7);
  assert.equal(PARTNERSHIP_AREAS.length, 5);
  assert.equal(SCRIPTURE_ANCHORS.length, 8);
});

test('English copy and search index contain all names, scriptures, locations, socials, and banking details', () => {
  const en = getCopy('en');
  const fullText = JSON.stringify({ en, SEARCH_ENTRIES, ORGANIZATION_INFO });
  const required = [
    'Christ Heritage International',
    "Pastor Sa'amo Shagbaor James",
    'Pastor John Wanda',
    'School of the Spirit Prophetic and Prayer Ministry',
    'Wukari, Taraba State, Nigeria',
    'Pentecostal-based faith body of Christ',
    'Luke 2:52',
    '1 Corinthians 2:12',
    'Ephesians 4:7–8',
    'Hebrews 10:7',
    'Ephesians 4:13',
    'James 1:27',
    'Mark 16:15',
    'Revelation 3:8',
    "SA'AMO JAMES",
    'Zenith Bank',
    '4212103773',
    'OPay',
    'Moniepoint',
    '8169220071',
    '08169220071',
    '08125992862',
    "James Sa'amo",
    '@jamessaamo',
    'orphans and widows',
    'favour in the sight of God and man',
  ];

  for (const term of required) {
    assert.ok(fullText.includes(term), `Missing required real detail: ${term}`);
  }
});
