import test from 'node:test';
import assert from 'node:assert/strict';
import { getCopy, LOCALE_OPTIONS } from './i18n';

test('all declared locales provide complete headline, nav, and CTA strings', () => {
  for (const option of LOCALE_OPTIONS) {
    const copy = getCopy(option.code);
    assert.ok(copy.hero.titleAccent.length > 0);
    assert.ok(copy.nav.donateNow.length > 0);
    assert.equal(copy.visionMission.visionBullets.length, 3);
    assert.equal(copy.visionMission.missionBullets.length, 3);
    assert.ok(copy.funding.bannerCta.length > 0);
  }
});

test('French locale returns translated hero greeting and funding label', () => {
  const fr = getCopy('fr');
  assert.equal(fr.hero.titleLine1, 'Bienvenue à');
  assert.equal(fr.nav.donateNow, 'Faire un don');
});
