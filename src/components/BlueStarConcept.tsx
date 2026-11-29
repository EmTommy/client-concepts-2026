import React, { useState } from 'react';
import {
  Phone,
  ShieldCheck,
  Building2,
  HardHat,
  Home,
  AlertTriangle,
  Check,
  MapPin,
  ArrowRight,
  ExternalLink,
  Upload,
} from 'lucide-react';
import { SmartImage } from './SmartImage';
import { useReveal, useHeaderShadow } from './useReveal';
import {
  evaluateRoofWarningSigns,
  getRoofLifespanStats,
  validateBlueStarQuote,
  ROOF_LIFESPAN_TABLE,
  type RoofMaterialId,
} from '../utils/conceptLogic';

const BlueStarIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

const WARNING_SIGNS_LIST = [
  { id: 'shingles', label: 'Curled, cracked or missing shingles' },
  { id: 'granules', label: 'Shingle granules accumulating in gutters' },
  { id: 'stains', label: 'Interior ceiling or wall water stains' },
  { id: 'leaks', label: 'Attic leaks or dampness after Central Florida storms' },
  { id: 'sagging', label: 'Sagging roof deck or uneven ridgeline' },
  { id: 'energy', label: 'Rising indoor cooling and energy bills' },
  { id: 'pipeboots', label: 'Cracked pipe boots or loose roof flashing' },
  { id: 'moss', label: 'Moss, lichen, algae streaks or heavy debris' },
  { id: 'ventilation', label: 'Poor attic ventilation or trapped heat/moisture' },
  { id: 'chimney', label: 'Deteriorating caulking around chimneys or skylights' },
];

const FLORIDA_COUNTIES: {
  name: string;
  region: string;
  x: number;
  y: number;
  isHq?: boolean;
  focus: string;
}[] = [
  {
    name: 'Orange',
    region: 'Orlando HQ (4506 Parkbreeze Ct)',
    x: 56,
    y: 52,
    isHq: true,
    focus: 'Commercial TPO, metal, coatings, labour crews & residential',
  },
  {
    name: 'Seminole',
    region: 'North Orlando Metro',
    x: 58,
    y: 43,
    focus: 'Commercial retail/office roofs & residential replacement',
  },
  {
    name: 'Volusia',
    region: 'Daytona & I-4 Corridor East',
    x: 68,
    y: 34,
    focus: 'Storm restoration, metal roofs & commercial flat systems',
  },
  {
    name: 'Osceola',
    region: 'Kissimmee & South Metro',
    x: 58,
    y: 65,
    focus: 'Hospitality, HOA communities, tile & commercial TPO',
  },
  {
    name: 'Lake',
    region: 'Clermont & Leesburg',
    x: 47,
    y: 44,
    focus: 'Residential shingle/metal & commercial facilities',
  },
  {
    name: 'Brevard',
    region: 'Space Coast & Melbourne',
    x: 76,
    y: 56,
    focus: 'High-wind commercial coatings, TPO & metal roofing',
  },
  {
    name: 'Sumter',
    region: 'The Villages & I-75 Corridor',
    x: 40,
    y: 42,
    focus: 'Residential inspections, maintenance & commercial buildings',
  },
  {
    name: 'Marion',
    region: 'Ocala & North Central FL',
    x: 42,
    y: 28,
    focus: 'Warehouses, agricultural/commercial metal & residential',
  },
  {
    name: 'Polk',
    region: 'Lakeland & Winter Haven',
    x: 46,
    y: 62,
    focus: 'Industrial distribution centers, TPO & labour-only crews',
  },
  {
    name: 'Hillsborough',
    region: 'Tampa Metro & I-4 West',
    x: 32,
    y: 64,
    focus: 'Commercial re-roofing, NDL warranties & contractor crews',
  },
  {
    name: 'Pinellas',
    region: 'St. Petersburg & Clearwater',
    x: 22,
    y: 66,
    focus: 'Coastal commercial flat roofs, elastomeric coatings & metal',
  },
  {
    name: 'Pasco',
    region: 'North Tampa Bay',
    x: 30,
    y: 54,
    focus: 'Commercial & residential roof replacement and repair',
  },
  {
    name: 'Leon',
    region: 'Tallahassee & North Florida',
    x: 16,
    y: 16,
    focus: 'Large commercial & contractor labour-only crew deployments',
  },
];

const COMMERCIAL_PROJECTS = [
  {
    title: 'Orlando Commercial TPO Roof Construction',
    category: 'TPO & Flat Systems',
    src: '/images/bluestar/commercial-tpo-orlando.webp',
    alt: 'Drone view of commercial TPO roof construction in Orlando FL by Blue Star Roofing',
  },
  {
    title: 'Large-Scale Commercial Roof Installation',
    category: 'Commercial New & Replacement',
    src: '/images/bluestar/commercial-drone.webp',
    alt: 'Aerial drone view of a commercial roofing project in Central Florida',
  },
  {
    title: 'Commercial Metal Roof Restoration',
    category: 'Metal & Coatings',
    src: '/images/bluestar/metal-roof-restoration.webp',
    alt: 'Drone view of commercial metal roof restoration in Orlando FL',
  },
  {
    title: 'Restaurant Roof Inspection & Cleaning',
    category: 'Retail & Restaurant Maintenance',
    src: '/images/bluestar/restaurant-roof.webp',
    alt: 'Commercial restaurant roof inspection and cleaning in Orlando FL',
  },
  {
    title: 'Commercial Facility Replacement & Cleaning',
    category: 'Elastomeric & Flat Maintenance',
    src: '/images/bluestar/commercial-roof-cleaning.webp',
    alt: 'Drone view after commercial roof replacement and cleaning in Orlando FL',
  },
  {
    title: 'Commercial Flat Roof Repair & Waterproofing',
    category: '24/7 Commercial Repair',
    src: '/images/bluestar/roof-repair.webp',
    alt: 'Drone photo of commercial roof repair in Orlando FL',
  },
];

const LAVINE_TIMELINE = [
  {
    year: '1986',
    title: 'Starts on the Tools at CentiMark Corporation',
    desc: 'Darin LaVine moves to Florida from Maryland and begins working as a hands-on commercial roofer at CentiMark, the largest commercial roofing contractor in the United States.',
  },
  {
    year: '~1990',
    title: 'Roofing Foreman (4 Years)',
    desc: 'Leads commercial crews on complex flat, single-ply, and industrial roofing assemblies.',
  },
  {
    year: '1992–1994',
    title: 'Commercial Superintendent',
    desc: 'Oversees multi-crew field operations, safety standards, and quality control across major projects.',
  },
  {
    year: '1994–2000',
    title: 'Branch Manager at CentiMark',
    desc: 'Six years managing branch operations, commercial bidding, manufacturer warranties, and large-scale client delivery.',
  },
  {
    year: '2000',
    title: 'Founds Resilient Roofing Inc.',
    desc: 'Serves as President for more than a decade, steering the company successfully through the 2008–2009 economic downturn.',
  },
  {
    year: '2006',
    title: 'Named to Entrepreneur Magazine’s Top 500',
    desc: 'Resilient Roofing Inc. earns national recognition on Entrepreneur Magazine’s Top 500 list.',
  },
  {
    year: 'Today’s firm',
    title: 'Founds Blue Star Roofing Inc. in Orlando',
    desc: 'Establishes Blue Star Roofing Inc. at 4506 Parkbreeze Ct, Orlando, FL.',
  },
  {
    year: 'Today',
    title: 'A True Family-Owned Central Florida Leader',
    desc: '50 years of combined team experience. Vice President Angelica LaVine holds her own state roofing licence as a certified contractor, and youngest son Daryl LaVine leads marketing, brand development and sales.',
  },
];

export const BlueStarConcept: React.FC = () => {
  // Interactive Tool 1: 10 Warning Signs Checker
  const [selectedSigns, setSelectedSigns] = useState<string[]>([
    'shingles',
    'granules',
    'stains',
  ]);
  const signEvaluation = evaluateRoofWarningSigns(selectedSigns, WARNING_SIGNS_LIST.length);

  // Interactive Tool 2: Roof Lifespan by Material
  const [activeMaterial, setActiveMaterial] = useState<RoofMaterialId>('metal');
  const lifespanStats = getRoofLifespanStats(activeMaterial);

  // Interactive 13-County Map Selection
  const [activeCountyName, setActiveCountyName] = useState<string>('Orange');
  const activeCounty =
    FLORIDA_COUNTIES.find((c) => c.name === activeCountyName) || FLORIDA_COUNTIES[0];

  // Multi-Audience Conversion Form State
  const [inquiryType, setInquiryType] = useState<'commercial' | 'crew' | 'residential'>('commercial');
  const [bsName, setBsName] = useState('');
  const [bsCompany, setBsCompany] = useState('');
  const [bsPhone, setBsPhone] = useState('');
  const [bsEmail, setBsEmail] = useState('');
  const [bsCounty, setBsCounty] = useState('Orange');
  const [bsSystemType, setBsSystemType] = useState('TPO Commercial Roofing');
  const [bsSqFtOrCrewSize, setBsSqFtOrCrewSize] = useState('');
  const [bsNotes, setBsNotes] = useState('');
  const [bsErrors, setBsErrors] = useState<Record<string, string>>({});
  const [bsSubmitted, setBsSubmitted] = useState(false);
  useReveal([], 'section ~ section h2, section ~ section h3, section ~ section article, section ~ section .rounded-\\[14px\\]');
  useHeaderShadow('bs-header');

  const toggleWarningSign = (id: string) => {
    setSelectedSigns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToFormWithPreset = (
    mode: 'commercial' | 'crew' | 'residential',
    systemPreset: string,
    notePreset?: string
  ) => {
    setInquiryType(mode);
    setBsSystemType(systemPreset);
    if (notePreset) {
      setBsNotes(notePreset);
    }
    setBsSubmitted(false);
    const el = document.getElementById('bs-contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBlueStarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBlueStarQuote({
      inquiryType,
      name: bsName,
      company: bsCompany,
      phone: bsPhone,
      email: bsEmail,
      county: bsCounty,
      propertyOrSystemType: bsSystemType,
      details: bsNotes,
    });
    setBsErrors(validation.errors);
    if (validation.valid) {
      setBsSubmitted(true);
    }
  };

  return (
    <div
      id="bluestar-top"
      className="min-h-screen bg-white text-[#1B1F24] font-body selection:bg-[#0B2545] selection:text-white"
    >
      {/* 1. STICKY HEADER — Strict 3-Zone Top Bar Contract */}
      <header id="bs-header" className="site-header sticky top-0 z-40 flex items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 lg:px-12 py-4 bg-white border-b border-[#0B2545]/15">
        <a
          href="#bluestar-top"
          className="font-condensed-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#0B2545] whitespace-nowrap shrink-0"
        >
          Blue Star Roofing Inc.
        </a>

        <nav
          aria-label="Blue Star Roofing Primary Navigation"
          className="hidden xl:flex items-center gap-7 text-sm font-medium text-[#1B1F24]"
        >
          <a
            href="#bs-commercial"
            className="hover:text-[#1F5FBF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Commercial
          </a>
          <a
            href="#bs-crews"
            className="hover:text-[#1F5FBF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contractors
          </a>
          <a
            href="#bs-residential"
            className="hover:text-[#1F5FBF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Residential
          </a>
          <a
            href="#bs-about"
            className="hover:text-[#1F5FBF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#bs-contact"
            className="hover:text-[#1F5FBF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#bs-contact"
            className="px-3.5 sm:px-5 py-2.5 text-sm font-semibold text-white bg-[#1F5FBF] hover:bg-[#0B2545] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span className="sm:hidden">Free Inspection</span>
            <span className="hidden sm:inline">Book a Free Inspection</span>
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION (WITH TOP LICENSING & 24/7 EMERGENCY CALLOUT BAR) */}
      <section className="relative bg-[#0B2545] text-white overflow-hidden">
        {/* Top Utility Strip inside Hero */}
        <div className="bg-[#07182E] border-b border-white/10 px-6 lg:px-12 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-[#E8F1FB]">
              <BlueStarIcon className="w-3.5 h-3.5 text-[#F5B700]" />
              <span>State-Certified Roofing Contractor · LIC # CCC1332950</span>
              <span aria-hidden="true">·</span>
              <span>GAF Platinum Elite™</span>
              <span aria-hidden="true">·</span>
              <span>Family Owned &amp; Operated</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-semibold text-[#FF6B1A]">24/7 Emergency Tarping &amp; Repair</span>
              <a
                href="tel:407-636-7365"
                className="inline-flex items-center gap-1.5 font-mono-code font-semibold text-white hover:text-[#F5B700] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 text-[#F5B700]" />
                407-636-7365
              </a>
            </div>
          </div>
        </div>

        {/* Hero Main Content */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-mono-code uppercase tracking-widest text-[#F5B700] mb-3">
                ORLANDO · CENTRAL FLORIDA · SINCE 1986 IN THE TRADE
              </p>

              <h1
                className="hero-in font-condensed-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.98] tracking-tight text-white mb-6"
                style={{ textWrap: 'balance' }}
              >
                Your Roof. <span className="text-[#F5B700]">Our Reputation.</span>
              </h1>

              <p className="text-lg text-[#E8F1FB]/90 leading-relaxed max-w-2xl mb-8">
                Family-owned commercial &amp; residential roofing contractor in Orlando across 13 Central Florida
                counties—led by Darin LaVine, who started on the tools at CentiMark in 1986.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => scrollToFormWithPreset('residential', 'Free Roof Inspection')}
                  className="px-6 py-3.5 text-base font-semibold text-[#0B2545] bg-[#F5B700] hover:bg-[#FFCA28] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Book a Free Inspection
                </button>
                <button
                  type="button"
                  onClick={() => scrollToFormWithPreset('commercial', 'TPO Commercial Roofing')}
                  className="px-6 py-3.5 text-base font-semibold text-white bg-[#1F5FBF] hover:bg-[#2970DC] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Request a Commercial Quote
                </button>
                <a
                  href="#bs-crews"
                  className="text-sm font-semibold text-[#E8F1FB] hover:text-[#F5B700] underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Need labour-only crews? →
                </a>
              </div>

              {/* Unboxed Credentials Line */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#E8F1FB]/80 pt-5 border-t border-white/15">
                <span>GAF Platinum Elite™</span>
                <span aria-hidden="true">·</span>
                <span>Carlisle Certified</span>
                <span aria-hidden="true">·</span>
                <span>Elevate</span>
                <span aria-hidden="true">·</span>
                <span>FRSA Member</span>
                <span aria-hidden="true">·</span>
                <span>BBB Accredited Profile</span>
                <span aria-hidden="true">·</span>
                <span>OSHA Certified</span>
              </div>
            </div>

            {/* Right Drone Commercial Photo Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 rounded-2xl overflow-hidden border border-white/20 bg-[#07182E] flex flex-col justify-between min-h-[300px]">
                <div className="bs-mosaic grid grid-cols-3 lg:grid-cols-2 lg:grid-rows-[1.4fr_1fr] gap-1.5 p-1.5 h-52 sm:h-72 lg:h-auto lg:flex-1 lg:min-h-[320px]">
                  <img
                    src="/images/bluestar/commercial-tpo-orlando.webp"
                    alt="Drone view of a commercial roofing project in Orlando FL by Blue Star Roofing Inc."
                    fetchPriority="high"
                    decoding="async"
                    className="lg:col-span-2 w-full h-full object-cover rounded-xl"
                  />
                  <img
                    src="/images/bluestar/commercial-drone.webp"
                    alt="Aerial view of a commercial roof installation in Central Florida"
                    decoding="async"
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <img
                    src="/images/bluestar/restaurant-roof.webp"
                    alt="Commercial restaurant roof project in Orlando FL"
                    decoding="async"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="p-5 bg-[#07182E]/95 border-t border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[#F5B700] font-mono-code font-semibold block">
                      COMMERCIAL ROOFING IS OUR SPECIALTY
                    </span>
                    <span className="text-[#E8F1FB]/80">
                      NDL (No Dollar Limit) Manufacturer Warranties · 13 FL Counties
                    </span>
                  </div>
                  <a
                    href="tel:407-636-7365"
                    className="px-3.5 py-2 rounded bg-[#FF6B1A] text-white font-semibold whitespace-nowrap shrink-0"
                  >
                    Call 407-636-7365
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width KPI Strip Below Hero Split */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/15">
            {[
              { value: '40 Years', label: 'In the roofing trade (Darin since 1986)' },
              { value: '13 Counties', label: 'Served across Central & North Florida' },
              { value: 'NDL Warranties', label: 'No Dollar Limit manufacturer coverage' },
              { value: 'Free Inspections', label: 'Commercial & residential roof assessments' },
            ].map((stat) => (
              <div key={stat.value} className="rounded-xl bg-white/5 border border-white/10 p-5">
                <p className="font-condensed-display text-3xl sm:text-4xl font-bold uppercase text-[#F5B700] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs text-[#E8F1FB]/80 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. "THREE WAYS WE WORK" (AUDIENCE SPLITTER) */}
      <section className="py-16 lg:py-20 px-6 lg:px-12 bg-[#E8F1FB] border-b border-[#0B2545]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#1F5FBF] mb-2">
              Three Distinct Divisions · Built for Scale
            </p>
            <h2 className="font-condensed-display text-4xl sm:text-5xl font-bold uppercase text-[#0B2545]">
              Three ways we work across Central Florida
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                title: '01. Commercial Roofing',
                audience: 'Property Managers, Facility Directors & Building Owners',
                desc: 'TPO, metal, coatings, flat roofs, manufacturer-backed NDL warranties and 24/7 emergency response.',
                img: '/images/bluestar/commercial-drone.webp',
                href: '#bs-commercial',
                cta: 'Explore Commercial Systems →',
              },
              {
                title: '02. Labour-Only Crews for Contractors',
                audience: 'General Contractors & Roofing Subcontractors',
                desc: 'State-licensed (CCC1332950), OSHA-certified, GAF-trained commercial roofing crews ready to plug into your job site.',
                img: '/images/bluestar/roof-replacement.webp',
                href: '#bs-crews',
                cta: 'Request a Labour Crew →',
              },
              {
                title: '03. Residential Roofing',
                audience: 'Central Florida Homeowners & HOAs',
                desc: 'Roof repair, full replacement (shingle, metal, tile), maintenance programs and free inspections, with financing available.',
                img: '/images/bluestar/best-roofers.webp',
                href: '#bs-residential',
                cta: 'Residential & Diagnostic Tools →',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-[14px] bg-white border border-[#0B2545]/15 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 w-full bg-[#0B2545]">
                    <SmartImage
                      src={card.img}
                      alt={card.title}
                      fallbackTitle={card.title}
                      fallbackSubtitle={card.audience}
                      fallbackTheme="bluestar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-mono-code text-[#1F5FBF] mb-1">{card.audience}</p>
                    <h3 className="font-condensed-display text-2xl font-bold uppercase text-[#0B2545] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#1B1F24]/80 leading-relaxed">{card.desc}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#0B2545]/10">
                  <a
                    href={card.href}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#1F5FBF] hover:text-[#0B2545] transition-colors"
                  >
                    {card.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMMERCIAL ROOFING (THE HEADLINE SECTION) */}
      <section id="bs-commercial" className="py-16 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#1F5FBF] mb-2">
              Orlando Commercial Roofing Contractor
            </p>
            <h2 className="font-condensed-display text-4xl sm:text-5xl font-bold uppercase text-[#0B2545] mb-3">
              Commercial roofing is our specialty.
            </h2>
            <p className="text-base text-[#1B1F24]/80 leading-relaxed">
              Certified by all major commercial rooftop manufacturers including GAF and Carlisle. We protect offices,
              retail centres, restaurants, warehouses, and multi-family HOAs across 13 Florida counties.
            </p>
          </div>

          {/* NDL Warranty Explainer Panel */}
          <div className="lg:col-span-5 rounded-[14px] bg-[#0B2545] text-white p-6 border border-[#0B2545]">
            <div className="flex items-center gap-2 text-xs font-mono-code text-[#F5B700] uppercase mb-2">
              <BlueStarIcon className="w-4 h-4 text-[#F5B700]" />
              <span>What is an NDL Warranty?</span>
            </div>
            <h3 className="font-condensed-display text-2xl font-bold uppercase mb-2">
              No Dollar Limit (NDL) Manufacturer Protection
            </h3>
            <p className="text-xs text-[#E8F1FB]/85 leading-relaxed">
              An NDL warranty provides manufacturer-backed coverage with <strong>no dollar cap on covered repairs</strong>,
              even if repair costs exceed the original installation value—available only through certified contractors
              like Blue Star Roofing Inc.
            </p>
          </div>
        </div>

        {/* 8 Commercial Systems Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {[
            {
              name: '01. TPO Roofing Systems',
              desc: 'Heat-welded single-ply membranes built for Florida UV reflectivity, energy savings, and severe storm durability.',
            },
            {
              name: '02. Commercial Roof Coatings',
              desc: 'Metal, flat, elastomeric, and spray-on silicone/acrylic coatings that extend membrane lifespan and stop leaks.',
            },
            {
              name: '03. Commercial Metal Roofing',
              desc: 'Standing seam, structural metal panels, and metal roof restoration rated for 50–75 years of service.',
            },
            {
              name: '04. Single-Ply, EPDM & Rubber',
              desc: 'High-flexibility EPDM and rubber roofing assemblies engineered for large warehouse and retail footprints.',
            },
            {
              name: '05. Spray Foam & Built-Up (Tar & Gravel)',
              desc: 'Seamless SPF insulation systems and multi-ply tar & gravel maintenance or tear-off replacements.',
            },
            {
              name: '06. Commercial Flat, Tile & Shingle',
              desc: 'Complete flat and pitched commercial systems for HOAs, hospitality, medical offices, and retail complexes.',
            },
            {
              name: '07. Commercial Roof Repair & Cleaning',
              desc: 'Leak tracing, ponding water mitigation, flashing rebuilds, and commercial roof cleaning & maintenance.',
            },
            {
              name: '08. 24/7 Emergency Roofing & Tarping',
              desc: 'Rapid-deployment emergency crews after hurricanes, hail, or sudden commercial membrane punctures.',
            },
          ].map((sys) => (
            <div
              key={sys.name}
              className="rounded-[14px] bg-[#E8F1FB]/55 border border-[#0B2545]/12 p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-condensed-display text-xl font-bold uppercase text-[#0B2545] mb-2">
                  {sys.name}
                </h3>
                <p className="text-xs text-[#1B1F24]/80 leading-relaxed mb-4">{sys.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => scrollToFormWithPreset('commercial', sys.name)}
                className="self-start text-xs font-semibold text-[#1F5FBF] hover:text-[#0B2545] whitespace-nowrap shrink-0"
              >
                Request commercial quote →
              </button>
            </div>
          ))}
        </div>

        {/* Commercial Drone Project Gallery */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-condensed-display text-2xl font-bold uppercase text-[#0B2545]">
              Verified Commercial Projects in Orlando &amp; Central Florida
            </h3>
            <span className="text-xs font-mono-code text-[#1B1F24]/65">Real Aerial &amp; Field Photography</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMERCIAL_PROJECTS.map((proj) => (
              <div
                key={proj.title}
                className="rounded-[14px] bg-white border border-[#0B2545]/15 overflow-hidden flex flex-col justify-between"
              >
                <div className="h-52 w-full bg-[#0B2545]">
                  <SmartImage
                    src={proj.src}
                    alt={proj.alt}
                    fallbackTitle={proj.title}
                    fallbackSubtitle={proj.category}
                    fallbackTheme="bluestar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono-code text-[#1F5FBF] uppercase">{proj.category}</p>
                    <h4 className="font-semibold text-sm text-[#0B2545]">{proj.title}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToFormWithPreset('commercial', proj.category, `Inquiry referencing ${proj.title}`)}
                    className="text-xs font-semibold text-[#1F5FBF] hover:underline whitespace-nowrap shrink-0"
                  >
                    Spec Similar →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 24/7 Emergency Band (Safety Orange #FF6B1A) */}
        <div className="rounded-[14px] bg-[#FF6B1A] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono-code uppercase tracking-wider text-white/90 mb-1">
              24/7 Emergency Commercial &amp; Residential Response
            </p>
            <h3 className="font-condensed-display text-3xl font-bold uppercase">
              Active Leak? Storm Damage? 24/7 Emergency Roofing &amp; Tarping.
            </h3>
            <p className="text-sm text-white/90 mt-1">
              Immediate dispatch across Orlando and 13 Central Florida counties to stop interior water damage.
            </p>
          </div>
          <a
            href="tel:407-636-7365"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B2545] hover:bg-[#133560] text-white font-bold text-base transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-[#F5B700]" />
            Call 407-636-7365 Now
          </a>
        </div>
      </section>

      {/* 5. LABOUR-ONLY CREWS (FOR GCs & SUBCONTRACTORS) */}
      <section id="bs-crews" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#0B2545] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#F5B700] mb-2">
              B2B Subcontracting · For General Contractors &amp; Roofing Subs
            </p>
            <h2 className="font-condensed-display text-4xl sm:text-5xl font-bold uppercase text-white mb-4">
              Need a roofing crew you can trust on your job site?
            </h2>
            <p className="text-base text-[#E8F1FB]/90 leading-relaxed mb-6">
              Blue Star provides <strong>labour-only commercial roofing crews</strong> for general contractors and
              subcontractors across Central Florida: state-licensed, insured, OSHA-certified and GAF-trained.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                'State-Certified Contractor (LIC # CCC1332950)',
                'OSHA Certified & Strict Site Safety Compliance',
                'GAF-Trained & Manufacturer-Certified Labourers',
                'Commercial Flat, TPO, Metal, Shingle & Tile Systems',
                'Rapid Mobilisation Across 13 Florida Counties',
                'Led by 40-Year CentiMark & Commercial Supervision Veteran',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-xs font-medium text-[#E8F1FB]"
                >
                  <BlueStarIcon className="w-3.5 h-3.5 text-[#F5B700] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                scrollToFormWithPreset('crew', 'Labour-Only Commercial Crew', 'GC / Subcontractor Crew Request')
              }
              className="px-7 py-3.5 rounded-lg bg-[#F5B700] hover:bg-[#FFCA28] text-[#0B2545] font-bold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              Request a Labour-Only Crew →
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[14px] overflow-hidden border border-white/20 bg-[#07182E]">
              <SmartImage
                src="/images/bluestar/commercial-roofer.webp"
                alt="Blue Star commercial roofer inspecting roof at sunset in Orlando FL"
                fallbackTitle="OSHA-Certified Commercial Labour Crews"
                fallbackSubtitle="Ready for General Contractor Deployment"
                fallbackTheme="bluestar"
                className="w-full h-72 object-cover"
              />
              <div className="p-5">
                <p className="text-xs font-mono-code text-[#F5B700] uppercase mb-1">
                  Capacity When Deadlines Are Tight
                </p>
                <p className="text-sm text-[#E8F1FB]/85">
                  Plug our experienced tear-off, dry-in, membrane welding, or metal installation crews directly into
                  your production schedule.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RESIDENTIAL ROOFING + 2 INTERACTIVE TOOLS */}
      <section id="bs-residential" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#E8F1FB]/60 border-b border-[#0B2545]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#1F5FBF] mb-2">
              Residential Roof Repair &amp; Replacement · Orlando, FL
            </p>
            <h2 className="font-condensed-display text-4xl sm:text-5xl font-bold uppercase text-[#0B2545] mb-3">
              Protecting Central Florida homes, family to family.
            </h2>
            <p className="text-base text-[#1B1F24]/80">
              “Regular roof upkeep isn’t an option for homeowners; it’s a must.” — Darin LaVine. The NRCA recommends
              inspecting your roof up to twice a year.
            </p>
          </div>

          {/* 5 Residential Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-14">
            {[
              {
                name: 'Roof Repair',
                desc: 'Fast leak repairs, wind-damaged shingles, pipe boots, flashing & storm damage restoration.',
              },
              {
                name: 'Roof Replacement',
                desc: 'Full tear-off and installation in architectural asphalt shingle, residential metal, and tile.',
              },
              {
                name: 'Maintenance Programs',
                desc: 'Scheduled semi-annual upkeep covering debris, caulking, boots, gutters, and attic ventilation.',
              },
              {
                name: 'Free Roof Inspections',
                desc: 'Honest, photo-documented roof health assessments before and after hurricane season.',
              },
              {
                name: 'Cleaning & Restoration',
                desc: 'Safe removal of moss, lichen, dark algae streaks, and dirt to extend shingle or tile life.',
              },
            ].map((svc) => (
              <div
                key={svc.name}
                className="rounded-[14px] bg-white border border-[#0B2545]/12 p-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-condensed-display text-xl font-bold uppercase text-[#0B2545] mb-2">
                    {svc.name}
                  </h3>
                  <p className="text-xs text-[#1B1F24]/80 leading-relaxed mb-4">{svc.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToFormWithPreset('residential', svc.name)}
                  className="self-start text-xs font-semibold text-[#1F5FBF] hover:text-[#0B2545]"
                >
                  Book Free Inspection →
                </button>
              </div>
            ))}
          </div>

          {/* Two Interactive Homeowner Tools Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
            {/* Interactive Tool 1: 10 Warning Signs Checker */}
            <div className="lg:col-span-7 rounded-[14px] bg-white border border-[#0B2545]/15 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono-code text-[#1F5FBF] uppercase mb-2">
                  <span>Interactive Diagnostic · 10 Warning Signs</span>
                  <span className="tabular-nums font-bold">
                    {signEvaluation.count} / {signEvaluation.total} Signs Checked
                  </span>
                </div>
                <h3 className="font-condensed-display text-3xl font-bold uppercase text-[#0B2545] mb-2">
                  Is your roof trying to tell you something?
                </h3>
                <p className="text-xs text-[#1B1F24]/75 mb-5">
                  Tick any warning signs you’ve spotted around your home. At 3 or more signs, we recommend scheduling a
                  complimentary inspection immediately.
                </p>

                {/* Gauge Bar */}
                <div className="w-full h-3 rounded-full bg-[#E8F1FB] overflow-hidden mb-6">
                  <div
                    className={`h-full transition-all duration-200 ${
                      signEvaluation.severity === 'urgent'
                        ? 'bg-[#FF6B1A]'
                        : signEvaluation.severity === 'moderate'
                          ? 'bg-[#F5B700]'
                          : 'bg-[#1F5FBF]'
                    }`}
                    style={{ width: `${Math.max(signEvaluation.percentage, 6)}%` }}
                  />
                </div>

                {/* 10 Checkboxes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                  {WARNING_SIGNS_LIST.map((sign) => {
                    const checked = selectedSigns.includes(sign.id);
                    return (
                      <label
                        key={sign.id}
                        className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#0B2545] text-white border-[#0B2545]'
                            : 'bg-[#E8F1FB]/40 text-[#1B1F24] border-[#0B2545]/15 hover:bg-[#E8F1FB]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleWarningSign(sign.id)}
                          className="accent-[#F5B700]"
                        />
                        <span>{sign.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Live Diagnostic Status Box */}
              <div
                role="status"
                className={`rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  signEvaluation.severity === 'urgent'
                    ? 'bg-[#0B2545] text-white'
                    : 'bg-[#E8F1FB] text-[#0B2545]'
                }`}
              >
                <div>
                  <p className="font-condensed-display text-2xl font-bold uppercase">
                    {signEvaluation.headline}
                  </p>
                  <p
                    className={`text-xs mt-1 ${
                      signEvaluation.severity === 'urgent' ? 'text-[#E8F1FB]/85' : 'text-[#1B1F24]/80'
                    }`}
                  >
                    {signEvaluation.recommendation}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    scrollToFormWithPreset(
                      'residential',
                      'Free Roof Inspection',
                      `Checked ${signEvaluation.count} warning signs: ${selectedSigns.join(', ')}`
                    )
                  }
                  className="px-5 py-3 rounded-lg bg-[#F5B700] text-[#0B2545] font-bold text-xs whitespace-nowrap shrink-0 hover:bg-[#FFCA28]"
                >
                  Pre-fill Free Inspection →
                </button>
              </div>
            </div>

            {/* Interactive Tool 2: Roof Lifespan by Material Comparator */}
            <div className="lg:col-span-5 rounded-[14px] bg-white border border-[#0B2545]/15 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono-code uppercase text-[#1F5FBF] mb-2">
                  Material Lifespan Guide · Blue Star Data
                </p>
                <h3 className="font-condensed-display text-3xl font-bold uppercase text-[#0B2545] mb-2">
                  How long should my roof last?
                </h3>
                <p className="text-xs text-[#1B1F24]/75 mb-5">
                  Select a roofing material below to compare typical service lifespan in years:
                </p>

                {/* Material Selector Buttons */}
                <div
                  role="group"
                  aria-label="Select roofing material"
                  className="flex flex-wrap gap-2 mb-6"
                >
                  {(Object.keys(ROOF_LIFESPAN_TABLE) as RoofMaterialId[]).map((matId) => {
                    const item = ROOF_LIFESPAN_TABLE[matId];
                    const active = activeMaterial === matId;
                    return (
                      <button
                        key={matId}
                        type="button"
                        onClick={() => setActiveMaterial(matId)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#0B2545] text-white'
                            : 'bg-[#E8F1FB] text-[#0B2545] hover:bg-[#D5E6FA]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Material Lifespan Bar */}
                <div className="rounded-xl bg-[#0B2545] text-white p-6 mb-6">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-sm font-semibold text-[#E8F1FB]">{lifespanStats.label}</span>
                    <span className="font-condensed-display text-4xl font-bold text-[#F5B700] tabular-nums">
                      {lifespanStats.rangeLabel}
                    </span>
                  </div>

                  <div className="w-full h-3.5 rounded-full bg-white/15 overflow-hidden mb-4">
                    <div
                      className="h-full bg-[#F5B700] transition-all duration-300"
                      style={{ width: `${lifespanStats.barPercentage}%` }}
                    />
                  </div>

                  <p className="text-xs text-[#E8F1FB]/90 mb-2">
                    <strong>Best For:</strong> {lifespanStats.application}
                  </p>
                  <p className="text-xs text-[#E8F1FB]/75">{lifespanStats.floridaNote}</p>
                </div>

                {/* All 5 Materials Quick Comparison Table */}
                <div className="space-y-2 text-xs">
                  {(Object.keys(ROOF_LIFESPAN_TABLE) as RoofMaterialId[]).map((matId) => {
                    const row = ROOF_LIFESPAN_TABLE[matId];
                    return (
                      <div key={matId} className="flex items-center justify-between py-1.5 border-b border-[#0B2545]/10">
                        <span className="font-medium text-[#0B2545]">{row.label}</span>
                        <span className="font-mono-code font-semibold text-[#1F5FBF] tabular-nums">
                          {row.rangeLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Financing Strip */}
              <div className="mt-6 pt-5 border-t border-[#0B2545]/15">
                <p className="text-xs font-semibold text-[#0B2545] mb-1">
                  Flexible Roof Financing Available
                </p>
                <p className="text-xs text-[#1B1F24]/75">
                  Financing offered through <strong>GoHearth</strong> &amp; <strong>Pinnacle Finance</strong>. Ask
                  for links during your free inspection (no invented rates or terms).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE LAVINE STORY (1986 -> TODAY TIMELINE) */}
      <section id="bs-about" className="py-16 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Story & Family Leadership */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#1F5FBF] mb-2">
              The LaVine Story · 40 Years in the Trade
            </p>
            <h2 className="font-condensed-display text-4xl sm:text-5xl font-bold uppercase text-[#0B2545] mb-4">
              Built from the roof deck up since 1986.
            </h2>

            <blockquote className="rounded-[14px] bg-[#0B2545] text-white p-6 mb-6">
              <p className="font-condensed-display text-2xl uppercase text-[#F5B700] mb-2">
                “It’s about catching problems early on and taking action.”
              </p>
              <footer className="text-xs text-[#E8F1FB]/80">
                — <strong>Darin LaVine</strong>, Founder &amp; President, Blue Star Roofing Inc.
              </footer>
            </blockquote>

            <div className="rounded-[14px] overflow-hidden border border-[#0B2545]/15 mb-6">
              <SmartImage
                src="https://www.24-7pressrelease.com/assets/attachments/053/press_release_distribution_0539968_238502.jpg"
                alt="Blue Star Roofing leadership and field team in Orlando FL"
                fallbackTitle="Darin, Angelica & Daryl LaVine"
                fallbackSubtitle="Family-owned & operated · Orlando, FL"
                fallbackTheme="bluestar"
                className="w-full h-60 object-cover"
              />
              <div className="p-5 bg-[#E8F1FB]/60">
                <p className="text-xs font-mono-code text-[#1F5FBF] uppercase mb-1">
                  Family-Owned &amp; Operated Leadership
                </p>
                <ul className="space-y-2 text-xs text-[#1B1F24]/90">
                  <li>
                    <strong>Darin LaVine (President &amp; Founder):</strong> Started on the tools at CentiMark in 1986;
                    former Foreman, Superintendent, Branch Manager, and President of Entrepreneur Top-500 Resilient
                    Roofing Inc.
                  </li>
                  <li>
                    <strong>Angelica LaVine (Vice President):</strong> Holds her own Florida state roofing licence as a
                    certified roofing contractor.
                  </li>
                  <li>
                    <strong>Daryl LaVine (Marketing &amp; Sales):</strong> Youngest son, leading brand development,
                    marketing, and customer growth.
                  </li>
                </ul>
              </div>
            </div>

            <a
              href="https://youtu.be/1100B-h2b2M"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#1F5FBF] hover:underline"
            >
              Watch the Blue Star feature video <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Right Vertical Timeline with Gold Stars */}
          <div className="lg:col-span-7">
            <div className="rounded-[14px] bg-[#E8F1FB]/45 border border-[#0B2545]/12 p-6 sm:p-8">
              <h3 className="font-condensed-display text-2xl font-bold uppercase text-[#0B2545] mb-6">
                Darin LaVine’s 40-Year Commercial &amp; Residential Career Timeline
              </h3>

              <div className="space-y-6">
                {LAVINE_TIMELINE.map((milestone) => (
                  <div
                    key={milestone.year}
                    className="flex items-start gap-4 pb-5 border-b border-[#0B2545]/10 last:border-b-0 last:pb-0"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#0B2545] text-[#F5B700] flex items-center justify-center shrink-0 mt-0.5">
                      <BlueStarIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono-code text-xs font-bold text-[#1F5FBF] tabular-nums">
                          {milestone.year}
                        </span>
                        <span aria-hidden="true">·</span>
                        <h4 className="font-condensed-display text-xl font-bold uppercase text-[#0B2545]">
                          {milestone.title}
                        </h4>
                      </div>
                      <p className="text-xs text-[#1B1F24]/80 leading-relaxed">{milestone.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CERTIFICATIONS WALL & 9. REVIEWS */}
      <section className="py-16 px-6 lg:px-12 bg-[#0B2545] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#F5B700] mb-2">
              Manufacturer Certifications &amp; Industry Credentials
            </p>
            <h2 className="font-condensed-display text-3xl sm:text-4xl font-bold uppercase text-white mb-6">
              Certified by all major rooftop manufacturers
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {[
                { name: 'GAF Platinum Elite™', note: 'Commercial Contractor' },
                { name: 'GAF Master Elite', note: '2019 Recognition' },
                { name: 'Carlisle Certified', note: 'Commercial Single-Ply' },
                { name: 'Elevate Roofing', note: 'Commercial Systems' },
                { name: 'FRSA Member', note: 'FL Roofing Assoc.' },
                { name: 'BBB Profile', note: 'Central Florida' },
                { name: 'OSHA Certified', note: 'Job-Site Safety' },
                { name: 'LIC # CCC1332950', note: 'State Certified' },
              ].map((badge) => (
                <div
                  key={badge.name}
                  className="rounded-xl bg-white/10 border border-white/15 p-3.5 text-center flex flex-col justify-center"
                >
                  <BlueStarIcon className="w-4 h-4 text-[#F5B700] mx-auto mb-1.5" />
                  <p className="font-condensed-display text-base font-bold uppercase text-white leading-tight">
                    {badge.name}
                  </p>
                  <p className="text-[11px] text-[#E8F1FB]/70 mt-0.5">{badge.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 9. REVIEWS SECTION */}
          <div className="pt-10 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono-code uppercase text-[#F5B700] mb-2">
                Verified Customer Feedback
              </p>
              <div className="rounded-[14px] bg-white text-[#0B2545] p-6">
                <div className="flex items-center gap-1 text-[#F5B700] mb-3" aria-label="5 out of 5 stars">
                  <BlueStarIcon className="w-4 h-4" />
                  <BlueStarIcon className="w-4 h-4" />
                  <BlueStarIcon className="w-4 h-4" />
                  <BlueStarIcon className="w-4 h-4" />
                  <BlueStarIcon className="w-4 h-4" />
                </div>
                <p className="font-condensed-display text-2xl font-bold uppercase mb-2">
                  “Very professional and no hassle.”
                </p>
                <p className="text-xs text-[#1B1F24]/75">
                  — <strong>Patricia Grisales</strong> (Verified Public Review)
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[14px] bg-white/5 border border-dashed border-white/25 p-5">
                <p className="text-xs font-mono-code text-[#F5B700] mb-2">GOOGLE REVIEWS</p>
                <p className="text-sm text-[#E8F1FB]/85 leading-relaxed mb-3">
                  Read what Orlando homeowners and property managers say about working with the LaVine family.
                </p>
                <a
                  href="https://maps.app.goo.gl/h9ear3JFMp6J7UXD6"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5B700] hover:underline"
                >
                  Open Google Maps Listing <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="rounded-[14px] bg-white/5 border border-dashed border-white/25 p-5">
                <p className="text-xs font-mono-code text-[#F5B700] mb-2">BETTER BUSINESS BUREAU</p>
                <p className="text-sm text-[#E8F1FB]/85 leading-relaxed mb-3">
                  Blue Star Roofing Inc. is listed with the BBB of Central Florida as a roofing contractor.
                </p>
                <a
                  href="https://www.bbb.org/us/fl/orlando/profile/roofing-contractors/blue-star-roofing-inc-0733-90709539"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5B700] hover:underline"
                >
                  View Official BBB Profile <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. SERVICE AREA (13 CENTRAL FLORIDA COUNTIES INTERACTIVE MAP) */}
      <section className="py-16 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono-code uppercase tracking-wider text-[#1F5FBF] mb-2">
            13 Florida Counties Served · Orlando Headquarters
          </p>
          <h2 className="font-condensed-display text-4xl sm:text-5xl font-bold uppercase text-[#0B2545] mb-3">
            Central &amp; North Florida Service Coverage
          </h2>
          <p className="text-base text-[#1B1F24]/80">
            Click any county on our interactive map or county directory to check dispatch availability and start a free
            inspection or commercial quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive 13-County Map Visualization */}
          <div className="lg:col-span-7 rounded-[14px] bg-[#0B2545] text-white p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#E8F1FB]/75 mb-4">
              <span>Interactive 13-County Coverage Map</span>
              <span>HQ: 4506 Parkbreeze Ct, Orlando, FL 32808</span>
            </div>

            <div className="relative w-full h-80 sm:h-96 rounded-xl bg-[#07182E] border border-white/15 overflow-hidden">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Stylized Central/North Florida Peninsula Outline */}
                <path
                  d="M 8 10 L 58 10 L 84 42 L 88 85 L 32 88 L 18 65 L 22 35 L 8 22 Z"
                  fill="#133560"
                  stroke="#1F5FBF"
                  strokeWidth="0.8"
                />
                {FLORIDA_COUNTIES.map((county) => (
                  <line
                    key={`fl-line-${county.name}`}
                    x1={56}
                    y1={52}
                    x2={county.x}
                    y2={county.y}
                    stroke="#F5B700"
                    strokeWidth="0.35"
                    opacity="0.4"
                  />
                ))}
              </svg>

              {FLORIDA_COUNTIES.map((county) => {
                const isSelected = county.name === activeCounty.name;
                return (
                  <button
                    key={county.name}
                    type="button"
                    onClick={() => {
                      setActiveCountyName(county.name);
                      setBsCounty(county.name);
                    }}
                    style={{ left: `${county.x}%`, top: `${county.y}%` }}
                    aria-label={`Select ${county.name} County`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-transform flex items-center gap-1 whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#F5B700] text-[#0B2545] scale-110 shadow-lg z-20 font-bold'
                        : county.isHq
                          ? 'bg-[#FF6B1A] text-white z-10'
                          : 'bg-white/90 text-[#0B2545] hover:bg-[#E8F1FB] z-10'
                    }`}
                  >
                    {county.isHq && <BlueStarIcon className="w-3 h-3 shrink-0" />}
                    <span>{county.name}</span>
                  </button>
                );
              })}
            </div>

            {/* All 13 County Filter Buttons */}
            <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/15">
              {FLORIDA_COUNTIES.map((c) => (
                <button
                  key={`btn-${c.name}`}
                  type="button"
                  onClick={() => {
                    setActiveCountyName(c.name);
                    setBsCounty(c.name);
                  }}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeCounty.name === c.name
                      ? 'bg-[#F5B700] text-[#0B2545] font-bold'
                      : 'bg-white/10 text-[#E8F1FB] hover:bg-white/20'
                  }`}
                >
                  {c.name} County
                </button>
              ))}
            </div>
          </div>

          {/* Selected County Detail Card */}
          <div className="lg:col-span-5 rounded-[14px] bg-[#E8F1FB] border border-[#0B2545]/15 p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono-code uppercase text-[#1F5FBF] mb-2">
                {activeCounty.isHq ? 'Central Florida Headquarters' : 'Active Dispatch County'}
              </p>
              <h3 className="font-condensed-display text-4xl font-bold uppercase text-[#0B2545] mb-2">
                We Serve {activeCounty.name} County, FL
              </h3>
              <p className="text-sm font-semibold text-[#1B1F24] mb-4">{activeCounty.region}</p>

              <div className="rounded-xl bg-white p-5 border border-[#0B2545]/10 mb-6">
                <p className="text-xs font-mono-code text-[#1F5FBF] uppercase mb-1">
                  Available in {activeCounty.name} County:
                </p>
                <p className="text-sm text-[#0B2545] font-medium mb-3">{activeCounty.focus}</p>
                <p className="text-xs text-[#1B1F24]/75">
                  State-Certified Roofing Contractor LIC # CCC1332950 · 24/7 Emergency Tarping · Free Inspections.
                </p>
              </div>

              <div className="text-xs text-[#1B1F24]/80 leading-relaxed mb-6">
                <strong>Complete 13-County Service Area:</strong> Orange, Seminole, Volusia, Osceola, Lake, Brevard,
                Sumter, Marion, Leon, Pinellas, Polk, Hillsborough, and Pasco Counties.
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setBsCounty(activeCounty.name);
                scrollToFormWithPreset('commercial', `Roofing Service in ${activeCounty.name} County`);
              }}
              className="w-full py-3.5 px-5 rounded-lg bg-[#1F5FBF] hover:bg-[#0B2545] text-white font-semibold text-sm transition-colors"
            >
              Book Inspection or Quote in {activeCounty.name} County →
            </button>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA & MULTI-AUDIENCE FORM */}
      <section id="bs-contact" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#0B2545] text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#F5B700] mb-2">
              Mon–Fri 8:30am–5:30pm · 24/7 Emergency Tarping · 407-636-7365
            </p>
            <h2 className="font-condensed-display text-4xl sm:text-5xl font-bold uppercase text-white mb-3">
              Your roof. Our reputation. Let’s take a look, free.
            </h2>
            <p className="text-base text-[#E8F1FB]/85 max-w-2xl mx-auto">
              Choose your inquiry type below—Commercial Quote, Labour-Only Contractor Crew, or Residential Free
              Inspection.
            </p>
          </div>

          {/* 3-Audience Mode Selector Tabs */}
          <div
            role="group"
            aria-label="Select Blue Star inquiry type"
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
          >
            {[
              { id: 'commercial' as const, label: '01. Commercial Roof Quote' },
              { id: 'crew' as const, label: '02. Request Labour-Only Crew' },
              { id: 'residential' as const, label: '03. Free Home Roof Inspection' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setInquiryType(tab.id);
                  setBsSubmitted(false);
                }}
                className={`py-3.5 px-4 rounded-xl font-condensed-display text-lg font-bold uppercase transition-colors ${
                  inquiryType === tab.id
                    ? 'bg-[#F5B700] text-[#0B2545]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {bsSubmitted ? (
            <div
              role="status"
              className="rounded-[14px] bg-white text-[#0B2545] p-8 text-center border-2 border-[#F5B700]"
            >
              <BlueStarIcon className="w-10 h-10 text-[#F5B700] mx-auto mb-3" />
              <h3 className="font-condensed-display text-3xl font-bold uppercase mb-2">
                Request Received by Blue Star Roofing Inc.
              </h3>
              <p className="text-sm text-[#1B1F24]/85 mb-6">
                Thank you, <strong>{bsName}</strong>. Our Orlando team has logged your{' '}
                <strong>{inquiryType.toUpperCase()}</strong> request for <strong>{bsCounty} County</strong> (
                {bsSystemType}). Need immediate 24/7 emergency tarping? Call <strong>407-636-7365</strong>.
              </p>
              <button
                type="button"
                onClick={() => setBsSubmitted(false)}
                className="px-6 py-2.5 rounded-lg bg-[#1F5FBF] text-white text-sm font-semibold hover:bg-[#0B2545]"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleBlueStarSubmit}
              noValidate
              className="rounded-[14px] bg-white text-[#1B1F24] p-6 sm:p-10 shadow-xl space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="bs-name" className="block text-xs font-bold uppercase text-[#0B2545] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="bs-name"
                    type="text"
                    value={bsName}
                    onChange={(e) => setBsName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#0B2545]/25 text-sm focus:outline-none focus:border-[#1F5FBF]"
                  />
                  {bsErrors.name && <p className="text-xs text-red-700 mt-1">{bsErrors.name}</p>}
                </div>

                <div>
                  <label htmlFor="bs-company" className="block text-xs font-bold uppercase text-[#0B2545] mb-1.5">
                    {inquiryType === 'residential' ? 'Neighborhood / HOA (Optional)' : 'Company / GC Firm'}
                  </label>
                  <input
                    id="bs-company"
                    type="text"
                    value={bsCompany}
                    onChange={(e) => setBsCompany(e.target.value)}
                    placeholder={
                      inquiryType === 'crew'
                        ? 'General Contractor company name'
                        : inquiryType === 'commercial'
                          ? 'Property management or company'
                          : 'Optional'
                    }
                    className="w-full px-4 py-2.5 rounded-lg border border-[#0B2545]/25 text-sm focus:outline-none focus:border-[#1F5FBF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="bs-phone" className="block text-xs font-bold uppercase text-[#0B2545] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="bs-phone"
                    type="tel"
                    value={bsPhone}
                    onChange={(e) => setBsPhone(e.target.value)}
                    placeholder="407-636-7365"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#0B2545]/25 text-sm focus:outline-none focus:border-[#1F5FBF]"
                  />
                  {bsErrors.phone && <p className="text-xs text-red-700 mt-1">{bsErrors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="bs-email" className="block text-xs font-bold uppercase text-[#0B2545] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="bs-email"
                    type="email"
                    value={bsEmail}
                    onChange={(e) => setBsEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#0B2545]/25 text-sm focus:outline-none focus:border-[#1F5FBF]"
                  />
                  {bsErrors.email && <p className="text-xs text-red-700 mt-1">{bsErrors.email}</p>}
                </div>

                <div>
                  <label htmlFor="bs-county" className="block text-xs font-bold uppercase text-[#0B2545] mb-1.5">
                    Florida County (13 Served) *
                  </label>
                  <select
                    id="bs-county"
                    value={bsCounty}
                    onChange={(e) => setBsCounty(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#0B2545]/25 text-sm focus:outline-none focus:border-[#1F5FBF]"
                  >
                    {FLORIDA_COUNTIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} County
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="bs-system" className="block text-xs font-bold uppercase text-[#0B2545] mb-1.5">
                    {inquiryType === 'crew'
                      ? 'System Type Needed for Crew'
                      : inquiryType === 'commercial'
                        ? 'Property & Roof System Type'
                        : 'Residential Service Needed'}
                  </label>
                  <input
                    id="bs-system"
                    type="text"
                    value={bsSystemType}
                    onChange={(e) => setBsSystemType(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#0B2545]/25 text-sm focus:outline-none focus:border-[#1F5FBF]"
                  />
                </div>

                <div>
                  <label htmlFor="bs-sqft" className="block text-xs font-bold uppercase text-[#0B2545] mb-1.5">
                    {inquiryType === 'crew'
                      ? 'Crew Size & Target Start Date'
                      : 'Approx. Roof Sq. Ft. or Property Type'}
                  </label>
                  <input
                    id="bs-sqft"
                    type="text"
                    value={bsSqFtOrCrewSize}
                    onChange={(e) => setBsSqFtOrCrewSize(e.target.value)}
                    placeholder={
                      inquiryType === 'crew'
                        ? 'e.g. 8-man TPO crew starting next Monday'
                        : 'e.g. 25,000 sq ft warehouse / retail / home'
                    }
                    className="w-full px-4 py-2.5 rounded-lg border border-[#0B2545]/25 text-sm focus:outline-none focus:border-[#1F5FBF]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="bs-notes" className="block text-xs font-bold uppercase text-[#0B2545] mb-1.5">
                  Project Scope or Inspection Notes
                </label>
                <textarea
                  id="bs-notes"
                  rows={3}
                  value={bsNotes}
                  onChange={(e) => setBsNotes(e.target.value)}
                  placeholder="Describe leaks, warranty needs, or project timeline..."
                  className="w-full px-4 py-2.5 rounded-lg border border-[#0B2545]/25 text-sm focus:outline-none focus:border-[#1F5FBF]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-lg bg-[#1F5FBF] hover:bg-[#0B2545] text-white font-condensed-display text-xl font-bold uppercase tracking-wide transition-colors"
              >
                {inquiryType === 'crew'
                  ? 'Request Labour-Only Commercial Crew'
                  : inquiryType === 'commercial'
                    ? 'Request Commercial Roofing Quote'
                    : 'Book My Free Roof Inspection'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 12. FOOTER */}
      <footer className="bg-[#07182E] text-[#E8F1FB]/80 py-12 px-6 lg:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/10 text-xs">
          <div>
            <p className="font-condensed-display text-2xl font-bold uppercase text-white mb-2">
              Blue Star Roofing Inc.
            </p>
            <p className="leading-relaxed mb-2">
              State-Certified Roofing Contractor
              <br />
              <strong>LIC # CCC1332950</strong> · Fully Licensed &amp; Insured
            </p>
            <p className="text-[#F5B700]">Family-Owned &amp; Operated · GAF Platinum Elite™</p>
          </div>

          <div>
            <p className="font-mono-code uppercase text-white mb-2">Orlando Headquarters</p>
            <div className="space-y-1 leading-relaxed">
              <p>4506 Parkbreeze Ct, Orlando, FL 32808</p>
              <p>
                Phone:{' '}
                <a href="tel:407-636-7365" className="text-white font-semibold hover:underline">
                  407-636-7365
                </a>
              </p>
              <p>Fax: 407-386-8311</p>
              <p>Email: Sales@bluestarroofinginc.com</p>
            </div>
          </div>

          <div>
            <p className="font-mono-code uppercase text-white mb-2">Hours &amp; Emergency</p>
            <div className="space-y-1 leading-relaxed">
              <p>Mon–Fri: 8:30am – 5:30pm</p>
              <p>Sat–Sun: Closed (After hours by appointment)</p>
              <p className="font-semibold text-[#FF6B1A]">24/7 Emergency Roofing &amp; Tarping</p>
            </div>
          </div>

          <div>
            <p className="font-mono-code uppercase text-white mb-2">Official Profiles</p>
            <div className="flex flex-col gap-1.5">
              <a
                href="https://www.bbb.org/us/fl/orlando/profile/roofing-contractors/blue-star-roofing-inc-0733-90709539"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Better Business Bureau (BBB) Profile →
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61557089664099"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Facebook Page →
              </a>
              <a
                href="https://www.instagram.com/blue_star_roofinginc/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram (@blue_star_roofinginc) →
              </a>
              <a
                href="https://maps.app.goo.gl/h9ear3JFMp6J7UXD6"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Google Maps Listing →
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8F1FB]/60">
          <span>© {new Date().getFullYear()} Blue Star Roofing Inc. All rights reserved.</span>
          <span>Website concept by Emmanuel · createwithme.online</span>
        </div>
      </footer>
    </div>
  );
};
