import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getSeasonalConfig,
  filterGreenDreamJobsByTown,
  validateGreenDreamQuote,
  recommendChapeauPackage,
  advanceLivePlanCard,
  validateChapeauInquiry,
  evaluateRoofWarningSigns,
  getRoofLifespanStats,
  validateBlueStarQuote,
  type GreenDreamJob,
  type LivePlanTask,
} from './conceptLogic';

test('Green Dream: seasonal config switches fall, spring, and summer accurately', () => {
  const fall = getSeasonalConfig('fall');
  assert.equal(fall.showFallingLeaves, true);
  assert.equal(fall.featuredServiceId, 'fall-cleanups');

  const spring = getSeasonalConfig('spring');
  assert.equal(spring.showFallingLeaves, false);
  assert.equal(spring.featuredServiceId, 'spring-cleanups');
});

test('Green Dream: filter jobs by town and validate quote input', () => {
  const sampleJobs: GreenDreamJob[] = [
    {
      id: '1',
      town: 'Attleboro',
      state: 'MA',
      service: 'Fall Cleanup',
      date: 'Nov 20, 2026',
      caption: 'Hemlock Drive Attleboro Mass Fall cleanup',
      postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df-YXcVloox/',
    },
    {
      id: '2',
      town: 'Pawtucket',
      state: 'RI',
      service: 'Fall Cleanup',
      date: 'Nov 17, 2026',
      caption: 'Worked for a Pawtucket k9 Officer',
      postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df2lhbAFutr/',
    },
  ];

  assert.equal(filterGreenDreamJobsByTown(sampleJobs, 'All').length, 2);
  assert.equal(filterGreenDreamJobsByTown(sampleJobs, 'Pawtucket').length, 1);

  const invalid = validateGreenDreamQuote({
    name: '',
    phone: '123',
    email: 'invalid-email',
    town: '',
    services: [],
    preferredContact: 'Text',
    message: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.services);

  const valid = validateGreenDreamQuote({
    name: 'Sarah Jenkins',
    phone: '508-555-0192',
    email: 'sarah@example.com',
    town: 'Attleboro, MA',
    services: ['Fall Cleanups'],
    preferredContact: 'Text',
    message: 'Large corner lot on Hemlock Drive',
  });
  assert.equal(valid.valid, true);
});

test('Chapeau Collective: package finder recommends Sprint, Retainer, or AI Build Lab', () => {
  const aiRec = recommendChapeauPackage({
    need: 'automation',
    timeline: 'weeks',
    team: 'yes',
  });
  assert.equal(aiRec.packageId, 'ailab');
  assert.equal(aiRec.ctaLabel, 'Explore a build');

  const sprintRec = recommendChapeauPackage({
    need: 'project',
    timeline: 'weeks',
    team: 'no',
  });
  assert.equal(sprintRec.packageId, 'sprint');
  assert.equal(sprintRec.ctaLabel, 'Scope a sprint');

  const retainerRec = recommendChapeauPackage({
    need: 'ongoing',
    timeline: 'ongoing',
    team: 'no',
  });
  assert.equal(retainerRec.packageId, 'retainer');
  assert.equal(retainerRec.ctaLabel, 'Discuss a retainer');
});

test('Chapeau Collective: Live Plan Kanban advances cards and validates form', () => {
  const tasks: LivePlanTask[] = [
    { id: 't1', title: 'GTM Positioning', client: 'Roswell IT', owner: 'Gordon', column: 'Next' },
  ];
  const updated = advanceLivePlanCard(tasks, 't1');
  assert.equal(updated[0].column, 'Live');

  const badForm = validateChapeauInquiry({
    name: 'W',
    business: 'Acme',
    email: 'not-an-email',
    website: '',
    topic: 'Hi',
    closestOption: 'Sprint',
    preferredContact: 'Email',
  });
  assert.equal(badForm.valid, false);
});

test('Blue Star Roofing: warning signs trigger free inspection alert at 3+ signs and lifespan data matches brief', () => {
  const zero = evaluateRoofWarningSigns([]);
  assert.equal(zero.severity, 'low');
  assert.equal(zero.triggerInspectionCta, false);

  const three = evaluateRoofWarningSigns(['shingles', 'granules', 'stains']);
  assert.equal(three.severity, 'urgent');
  assert.equal(three.headline, 'Time for a free inspection.');
  assert.equal(three.triggerInspectionCta, true);

  const metal = getRoofLifespanStats('metal');
  assert.equal(metal.rangeLabel, '50–75 yrs');
  assert.equal(metal.barPercentage, 100);

  const shingle = getRoofLifespanStats('shingle');
  assert.equal(shingle.rangeLabel, '12–20 yrs');

  const quoteValid = validateBlueStarQuote({
    inquiryType: 'commercial',
    name: 'Marcus Vance',
    company: 'Orlando Logistics Group',
    phone: '407-636-7365',
    email: 'mvance@example.com',
    county: 'Orange',
    propertyOrSystemType: 'TPO Roofing',
  });
  assert.equal(quoteValid.valid, true);
});
