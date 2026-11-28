export type GreenDreamSeason = 'fall' | 'spring' | 'summer';

export interface SeasonalConfig {
  id: GreenDreamSeason;
  bannerText: string;
  featuredServiceId: string;
  accentHex: string;
  subNote: string;
  showFallingLeaves: boolean;
}

export function getSeasonalConfig(season: GreenDreamSeason): SeasonalConfig {
  switch (season) {
    case 'fall':
      return {
        id: 'fall',
        bannerText: 'Now booking fall cleanups across MA & RI',
        featuredServiceId: 'fall-cleanups',
        accentHex: '#D98E32',
        subNote: 'Booking fast for fall — leaf removal, bed cleanup & full haul-away.',
        showFallingLeaves: true,
      };
    case 'spring':
      return {
        id: 'spring',
        bannerText: 'Now booking spring cleanups & bed edging [CONFIRM]',
        featuredServiceId: 'spring-cleanups',
        accentHex: '#5FA35A',
        subNote: 'Winter debris clearing, fresh mulch beds & early-season lawn prep.',
        showFallingLeaves: false,
      };
    case 'summer':
      return {
        id: 'summer',
        bannerText: 'Booking summer yard transformations & makeovers',
        featuredServiceId: 'yard-transformations',
        accentHex: '#1E3D2F',
        subNote: 'Full yard makeovers like our South Washington Street North Attleboro project.',
        showFallingLeaves: false,
      };
  }
}

export interface GreenDreamJob {
  id: string;
  town: string;
  state: 'MA' | 'RI';
  service: string;
  date: string;
  caption: string;
  postUrl: string;
  streetNote?: string;
}

export function filterGreenDreamJobsByTown(jobs: GreenDreamJob[], townFilter: string): GreenDreamJob[] {
  if (!townFilter || townFilter === 'All') {
    return jobs;
  }
  return jobs.filter((job) => job.town.toLowerCase().includes(townFilter.toLowerCase()));
}

export interface GreenDreamQuoteInput {
  name: string;
  phone: string;
  email: string;
  town: string;
  services: string[];
  preferredContact: 'Call' | 'Text' | 'Email';
  message: string;
  photoName?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+()\-\s]{7,20}$/;

export function validateGreenDreamQuote(input: GreenDreamQuoteInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!input.phone || !PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.town || input.town.trim().length === 0) {
    errors.town = 'Please select your town.';
  }
  if (!input.services || input.services.length === 0) {
    errors.services = 'Please select at least one yard service.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

// ============================================================================
// 2. THE CHAPEAU COLLECTIVE (GLASGOW) PURE LOGIC
// ============================================================================

export type ChapeauNeed = 'project' | 'ongoing' | 'automation';
export type ChapeauTimeline = 'weeks' | 'ongoing' | 'unsure';
export type ChapeauTeam = 'yes' | 'no' | 'partly';
export type ChapeauPackageId = 'sprint' | 'retainer' | 'ailab';

export interface ChapeauFinderAnswers {
  need: ChapeauNeed;
  timeline: ChapeauTimeline;
  team: ChapeauTeam;
}

export interface ChapeauRecommendation {
  packageId: ChapeauPackageId;
  title: string;
  rationale: string;
  ctaLabel: string;
}

export function recommendChapeauPackage(answers: ChapeauFinderAnswers): ChapeauRecommendation {
  if (answers.need === 'automation') {
    return {
      packageId: 'ailab',
      title: 'AI Build Lab',
      rationale:
        'You need practical tools, workflows or automation agents engineered around how your team actually operates — without AI theatre.',
      ctaLabel: 'Explore a build',
    };
  }

  if (answers.need === 'project' || answers.timeline === 'weeks') {
    return {
      packageId: 'sprint',
      title: 'Marketing Sprint',
      rationale:
        'You have a defined commercial or marketing deliverable on a deadline — ideal for a focused sprint with clear outputs and zero 10-page proposals.',
      ctaLabel: 'Scope a sprint',
    };
  }

  return {
    packageId: 'retainer',
    title: 'Growth Retainer',
    rationale:
      answers.team === 'no'
        ? 'Ongoing senior direction, managed marketing and practical AI without the overhead of hiring a full in-house department.'
        : 'Senior commercial direction and hands-on execution working alongside your existing people to accelerate pipeline and delivery.',
    ctaLabel: 'Discuss a retainer',
  };
}

export type LivePlanColumn = 'Live' | 'Next' | 'Waiting' | 'Changed' | 'Decision needed';

export interface LivePlanTask {
  id: string;
  title: string;
  client: string;
  owner: string;
  column: LivePlanColumn;
}

const COLUMN_ORDER: LivePlanColumn[] = ['Next', 'Live', 'Waiting', 'Changed', 'Decision needed'];

export function advanceLivePlanCard(tasks: LivePlanTask[], taskId: string): LivePlanTask[] {
  return tasks.map((task) => {
    if (task.id !== taskId) return task;
    const currentIndex = COLUMN_ORDER.indexOf(task.column);
    const nextColumn = COLUMN_ORDER[(currentIndex + 1) % COLUMN_ORDER.length];
    return { ...task, column: nextColumn };
  });
}

export interface ChapeauInquiryInput {
  name: string;
  business: string;
  email: string;
  website: string;
  topic: string;
  closestOption: string;
  preferredContact: string;
}

export function validateChapeauInquiry(input: ChapeauInquiryInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid business email.';
  }
  if (!input.topic || input.topic.trim().length < 5) {
    errors.topic = 'Tell us briefly what you want to talk about.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

// ============================================================================
// 3. BLUE STAR ROOFING INC. (ORLANDO, FL) PURE LOGIC
// ============================================================================

export interface WarningSignEvaluation {
  count: number;
  total: number;
  percentage: number;
  severity: 'low' | 'moderate' | 'urgent';
  headline: string;
  recommendation: string;
  triggerInspectionCta: boolean;
}

export function evaluateRoofWarningSigns(selectedIds: string[], totalSigns = 10): WarningSignEvaluation {
  const uniqueCount = new Set(selectedIds).size;
  const clampedCount = Math.min(Math.max(uniqueCount, 0), totalSigns);
  const percentage = Math.round((clampedCount / totalSigns) * 100);

  if (clampedCount >= 3) {
    return {
      count: clampedCount,
      total: totalSigns,
      percentage,
      severity: 'urgent',
      headline: 'Time for a free inspection.',
      recommendation:
        'With 3 or more warning signs present, moisture intrusion or deck wear can accelerate rapidly in Central Florida storms. Book a complimentary Blue Star inspection right away.',
      triggerInspectionCta: true,
    };
  }

  if (clampedCount >= 1) {
    return {
      count: clampedCount,
      total: totalSigns,
      percentage,
      severity: 'moderate',
      headline: 'Early warning signs detected — catch problems early.',
      recommendation:
        'As Darin LaVine notes: "It\'s about catching problems early on and taking action." The NRCA recommends inspecting your roof up to twice a year.',
      triggerInspectionCta: true,
    };
  }

  return {
    count: 0,
    total: totalSigns,
    percentage: 0,
    severity: 'low',
    headline: 'Select any warning signs you have noticed on your property.',
    recommendation:
      'Even without visible leaks, semi-annual roof inspections keep warranties valid and prevent costly structural repairs.',
    triggerInspectionCta: false,
  };
}

export type RoofMaterialId = 'shingle' | 'asphalt' | 'wood' | 'rubber' | 'metal';

export interface RoofLifespanData {
  id: RoofMaterialId;
  label: string;
  minYears: number;
  maxYears: number;
  rangeLabel: string;
  barPercentage: number;
  application: string;
  floridaNote: string;
}

export const ROOF_LIFESPAN_TABLE: Record<RoofMaterialId, RoofLifespanData> = {
  shingle: {
    id: 'shingle',
    label: 'Composition Shingle',
    minYears: 12,
    maxYears: 20,
    rangeLabel: '12–20 yrs',
    barPercentage: Math.round((20 / 75) * 100),
    application: 'Residential & light commercial sloped roofs',
    floridaNote: 'Requires twice-yearly inspection after heavy Florida summer UV and hurricane winds.',
  },
  asphalt: {
    id: 'asphalt',
    label: 'Asphalt Shingle',
    minYears: 15,
    maxYears: 30,
    rangeLabel: '15–30 yrs',
    barPercentage: Math.round((30 / 75) * 100),
    application: 'Residential homes & HOA communities across Central Florida',
    floridaNote: 'GAF architectural shingles offer strong wind resistance and algae protection.',
  },
  wood: {
    id: 'wood',
    label: 'Wood Shake / Shingle',
    minYears: 20,
    maxYears: 25,
    rangeLabel: '20–25 yrs',
    barPercentage: Math.round((25 / 75) * 100),
    application: 'Specialty residential roofs',
    floridaNote: 'Needs periodic cleaning & restoration to prevent moss, lichen and humidity decay.',
  },
  rubber: {
    id: 'rubber',
    label: 'Rubber / EPDM / Single-Ply',
    minYears: 30,
    maxYears: 50,
    rangeLabel: '30–50 yrs',
    barPercentage: Math.round((50 / 75) * 100),
    application: 'Commercial flat roofs, warehouses, retail & offices',
    floridaNote: 'Eligible for elastomeric roof coatings and manufacturer-backed NDL warranties.',
  },
  metal: {
    id: 'metal',
    label: 'Commercial & Residential Metal',
    minYears: 50,
    maxYears: 75,
    rangeLabel: '50–75 yrs',
    barPercentage: 100,
    application: 'Commercial facilities, industrial buildings & long-term residential homes',
    floridaNote: 'Maximum hurricane resilience, solar reflectivity, and lowest lifecycle cost over 50+ years.',
  },
};

export function getRoofLifespanStats(materialId: RoofMaterialId): RoofLifespanData {
  return ROOF_LIFESPAN_TABLE[materialId];
}

export interface BlueStarQuoteInput {
  inquiryType: 'commercial' | 'crew' | 'residential';
  name: string;
  company?: string;
  phone: string;
  email: string;
  county: string;
  propertyOrSystemType: string;
  details?: string;
}

export function validateBlueStarQuote(input: BlueStarQuoteInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!input.phone || !PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = 'Please enter a valid callback number.';
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.county || input.county.trim().length === 0) {
    errors.county = 'Please select one of our 13 Florida counties.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
