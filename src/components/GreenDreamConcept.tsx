import React, { useState } from 'react';
import {
  Leaf,
  MapPin,
  ArrowRight,
  ExternalLink,
  Check,
  Upload,
  Phone,
  Sparkles,
  SlidersHorizontal,
  Calendar,
  Instagram,
} from 'lucide-react';
import {
  getSeasonalConfig,
  filterGreenDreamJobsByTown,
  validateGreenDreamQuote,
  type GreenDreamSeason,
  type GreenDreamJob,
} from '../utils/conceptLogic';

interface BeforeAfterProject {
  id: string;
  title: string;
  town: string;
  state: 'MA' | 'RI';
  date: string;
  caption: string;
  postUrl: string;
  serviceType: string;
  beforeSummary: string;
  afterSummary: string;
  variant: 'hemlock' | 'washington' | 'rehoboth' | 'pawtucket';
}

const BEFORE_AFTER_PROJECTS: BeforeAfterProject[] = [
  {
    id: 'hemlock-attleboro',
    title: 'Hemlock Drive Fall Cleanup',
    town: 'Attleboro',
    state: 'MA',
    date: 'Nov 20, 2026',
    caption: 'Hemlock Drive Attleboro Mass Fall cleanup',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df-YXcVloox/',
    serviceType: 'Full Fall Cleanup & Haul-Away',
    beforeSummary: 'Heavy oak & maple leaf blanket across front lawn, driveway border, and foundation beds.',
    afterSummary: 'Turf blown clean to the soil line, crisp bed edges restored, and 100% of leaf debris hauled away.',
    variant: 'hemlock',
  },
  {
    id: 'south-washington-na',
    title: 'South Washington St. Transformation',
    town: 'North Attleboro',
    state: 'MA',
    date: 'Jun 30, 2026',
    caption:
      'Long and Beautiful yard transformation today in North Attleboro Mass. She was very happy with the outcome. Right on South Washington Street!!',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/DaOnc2zjjlG/',
    serviceType: 'Full Yard Transformation',
    beforeSummary: 'Overgrown perimeter beds, uneven turf edges, and crowded ornamental shrubs along a long lot.',
    afterSummary: 'Sculpted shrub line, freshly cut bed borders, dark mulch dressing, and striped emerald lawn.',
    variant: 'washington',
  },
  {
    id: 'rehoboth-cleanup',
    title: 'Rehoboth Country Lot Cleanup',
    town: 'Rehoboth',
    state: 'MA',
    date: 'Nov 14, 2026',
    caption: 'Beautiful yard in Rehoboth Mass Fall Cleanup',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/DfvID8fFuul/',
    serviceType: 'Large-Lot Fall Leaf Removal',
    beforeSummary: 'Thick tree-line leaf drift burying stone wall borders and wide backyard lawn expanse.',
    afterSummary: 'Spotless open lawn ready for winter dormancy with clean stone wall borders and clear beds.',
    variant: 'rehoboth',
  },
  {
    id: 'pawtucket-k9',
    title: 'Pawtucket K9 Officer Property',
    town: 'Pawtucket',
    state: 'RI',
    date: 'Nov 17, 2026',
    caption: 'Another great fall cleanup! Worked for a Pawtucket k9 Officer',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df2lhbAFutr/',
    serviceType: 'Residential Fall Cleanup',
    beforeSummary: 'Wet autumn leaf buildup across fenced yard, walkways, and patio corners.',
    afterSummary: 'Safe, clean, debris-free turf and walkways cleared corner-to-corner.',
    variant: 'pawtucket',
  },
];

const INSTAGRAM_JOBS: GreenDreamJob[] = [
  {
    id: 'ig-1',
    town: 'Attleboro',
    state: 'MA',
    service: 'Fall Cleanup',
    date: 'Nov 24, 2026',
    caption: 'Fall Cleanup Attleboro Mass',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/DgI4Nh1ljTB/',
  },
  {
    id: 'ig-2',
    town: 'North Attleboro',
    state: 'MA',
    service: 'Fall Cleanup',
    date: 'Nov 23, 2026',
    caption: 'North Attleboro Mass Fall cleanup',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/DgGGVKoFuDT/',
  },
  {
    id: 'ig-3',
    town: 'Attleboro',
    state: 'MA',
    service: 'Fall Cleanup',
    date: 'Nov 20, 2026',
    caption: 'Hemlock Drive Attleboro Mass Fall cleanup',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df-YXcVloox/',
    streetNote: 'Hemlock Drive',
  },
  {
    id: 'ig-4',
    town: 'Plainville & Seekonk',
    state: 'MA',
    service: '2 Fall Cleanups in 1 Day',
    date: 'Nov 18, 2026',
    caption: '2 Fall cleanups today! Plainville Mass and Seekonk Mass',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df5XPOaFrVF/',
  },
  {
    id: 'ig-5',
    town: 'Pawtucket',
    state: 'RI',
    service: 'Fall Cleanup',
    date: 'Nov 17, 2026',
    caption: 'Another great fall cleanup! Worked for a Pawtucket k9 Officer',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df2lhbAFutr/',
  },
  {
    id: 'ig-6',
    town: 'Lincoln',
    state: 'RI',
    service: 'Fall Cleanup',
    date: 'Nov 16, 2026',
    caption: 'Another great job on a fall cleanup! Lincoln Rhode Island Today!',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df0VaYuFl8m/',
  },
  {
    id: 'ig-7',
    town: 'Rehoboth',
    state: 'MA',
    service: 'Fall Cleanup',
    date: 'Nov 14, 2026',
    caption: 'Beautiful yard in Rehoboth Mass Fall Cleanup',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/DfvID8fFuul/',
  },
  {
    id: 'ig-8',
    town: 'North Attleboro',
    state: 'MA',
    service: 'Yard Transformation',
    date: 'Jun 30, 2026',
    caption:
      'Long and Beautiful yard transformation today in North Attleboro Mass. She was very happy with the outcome. Right on South Washington Street!!',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/DaOnc2zjjlG/',
    streetNote: 'South Washington Street',
  },
  {
    id: 'ig-9',
    town: 'Attleboro',
    state: 'MA',
    service: 'Spring Cleanup [CONFIRM]',
    date: 'Mar 21, 2026',
    caption: 'Early spring yard prep & seasonal cleanup work across Bristol County',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/DWKhtz8jvTj/',
  },
];

interface TownNode {
  id: string;
  name: string;
  state: 'MA' | 'RI';
  isHomeBase?: boolean;
  x: number;
  y: number;
  caption: string;
  date: string;
  postUrl: string;
  landmark: string;
}

const TOWN_NODES: TownNode[] = [
  {
    id: 'plainville',
    name: 'Plainville',
    state: 'MA',
    x: 42,
    y: 18,
    caption: '2 Fall cleanups today! Plainville Mass and Seekonk Mass',
    date: 'Nov 18, 2026',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df5XPOaFrVF/',
    landmark: 'Northern Route 1 Corridor',
  },
  {
    id: 'north-attleboro',
    name: 'North Attleboro',
    state: 'MA',
    x: 45,
    y: 35,
    caption:
      'Long and Beautiful yard transformation today in North Attleboro Mass. She was very happy with the outcome. Right on South Washington Street!!',
    date: 'Jun 30 & Nov 23, 2026',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/DaOnc2zjjlG/',
    landmark: 'South Washington Street',
  },
  {
    id: 'attleboro',
    name: 'Attleboro',
    state: 'MA',
    isHomeBase: true,
    x: 58,
    y: 44,
    caption: 'Hemlock Drive Attleboro Mass Fall cleanup · Fall Cleanup Attleboro Mass',
    date: 'Nov 20 & Nov 24, 2026',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df-YXcVloox/',
    landmark: 'Home Base · Hemlock Drive',
  },
  {
    id: 'rehoboth',
    name: 'Rehoboth',
    state: 'MA',
    x: 77,
    y: 62,
    caption: 'Beautiful yard in Rehoboth Mass Fall Cleanup',
    date: 'Nov 14, 2026',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/DfvID8fFuul/',
    landmark: 'Wooded Acreage & Country Lots',
  },
  {
    id: 'seekonk',
    name: 'Seekonk',
    state: 'MA',
    x: 58,
    y: 74,
    caption: '2 Fall cleanups today! Plainville Mass and Seekonk Mass',
    date: 'Nov 18, 2026',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df5XPOaFrVF/',
    landmark: 'MA / RI State Line Communities',
  },
  {
    id: 'pawtucket',
    name: 'Pawtucket',
    state: 'RI',
    x: 40,
    y: 68,
    caption: 'Another great fall cleanup! Worked for a Pawtucket k9 Officer',
    date: 'Nov 17, 2026',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df2lhbAFutr/',
    landmark: 'Across the RI Border',
  },
  {
    id: 'lincoln',
    name: 'Lincoln',
    state: 'RI',
    x: 24,
    y: 56,
    caption: 'Another great job on a fall cleanup! Lincoln Rhode Island Today!',
    date: 'Nov 16, 2026',
    postUrl: 'https://www.instagram.com/greendream.landscapes/p/Df0VaYuFl8m/',
    landmark: 'Blackstone Valley, RI',
  },
];

const YardVisualLayer: React.FC<{
  state: 'before' | 'after';
  variant: BeforeAfterProject['variant'];
}> = ({ state, variant }) => {
  const isBefore = state === 'before';
  const skyColor = isBefore ? '#D9CFC1' : '#DCEFE1';
  const turfMain = isBefore ? '#7E744D' : '#3E8849';
  const turfStripe = isBefore ? '#6E6440' : '#4FA056';
  const bedColor = isBefore ? '#6A533D' : '#2C1F17';

  return (
    <svg
      viewBox="0 0 800 460"
      className="w-full h-full object-cover select-none"
      role="img"
      aria-label={`${state === 'before' ? 'Before' : 'After'} yard visual for ${variant}`}
    >
      <defs>
        <linearGradient id={`sky-${state}-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyColor} />
          <stop offset="100%" stopColor={isBefore ? '#EFE8DC' : '#F4F9F4'} />
        </linearGradient>
        <pattern
          id={`stripes-${state}-${variant}`}
          width="48"
          height="460"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(18)"
        >
          <rect width="24" height="460" fill={turfMain} />
          <rect x="24" width="24" height="460" fill={turfStripe} />
        </pattern>
      </defs>

      {/* Sky & Background Trees */}
      <rect width="800" height="210" fill={`url(#sky-${state}-${variant})`} />
      <g opacity="0.88">
        <circle cx="110" cy="145" r="75" fill={isBefore ? '#9C622B' : '#2D5A3C'} />
        <circle cx="220" cy="155" r="65" fill={isBefore ? '#B87B31' : '#3C754C'} />
        <circle cx="670" cy="135" r="85" fill={isBefore ? '#8A5224' : '#244A32'} />
        <circle cx="570" cy="155" r="60" fill={isBefore ? '#C48836' : '#4A8956'} />
      </g>

      {/* Distinct Property Architecture & Landscape per Variant */}
      {variant === 'hemlock' && (
        <g transform="translate(275, 72)">
          <rect x="0" y="52" width="240" height="92" rx="4" fill="#F5F2EB" stroke="#3A2E25" strokeWidth="2" />
          <polygon points="-14,52 120,-8 254,52" fill="#3A2E25" />
          <rect x="98" y="88" width="44" height="56" fill="#1E3D2F" />
          <rect x="28" y="76" width="38" height="34" fill="#DCE6E0" stroke="#3A2E25" strokeWidth="1.5" />
          <rect x="174" y="76" width="38" height="34" fill="#DCE6E0" stroke="#3A2E25" strokeWidth="1.5" />
        </g>
      )}

      {variant === 'washington' && (
        <g transform="translate(430, 68)">
          <rect x="0" y="48" width="260" height="96" rx="4" fill="#EAE4D7" stroke="#3A2E25" strokeWidth="2" />
          <polygon points="-12,48 130,-10 272,48" fill="#2A3B30" />
          <rect x="35" y="74" width="52" height="36" fill="#DCE6E0" stroke="#3A2E25" strokeWidth="1.5" />
          <rect x="125" y="74" width="52" height="36" fill="#DCE6E0" stroke="#3A2E25" strokeWidth="1.5" />
          <rect x="205" y="86" width="34" height="58" fill="#D98E32" />
        </g>
      )}

      {variant === 'rehoboth' && (
        <g>
          {/* New England Fieldstone Wall across Country Acreage */}
          <rect x="0" y="184" width="800" height="24" fill="#8C857B" stroke="#3A2E25" strokeWidth="1.5" />
          {[40, 120, 200, 280, 360, 440, 520, 600, 680, 750].map((wx) => (
            <rect
              key={wx}
              x={wx}
              y="187"
              width="55"
              height="16"
              rx="6"
              fill="#A69F95"
              stroke="#5A534A"
              strokeWidth="1"
            />
          ))}
        </g>
      )}

      {variant === 'pawtucket' && (
        <g>
          {/* Cedar Privacy Fence & Backyard Patio */}
          <rect x="40" y="128" width="720" height="80" fill="#B68E65" stroke="#5A422B" strokeWidth="2" />
          {[100, 180, 260, 340, 420, 500, 580, 660].map((fx) => (
            <line key={fx} x1={fx} y1="128" x2={fx} y2="208" stroke="#7A5A3C" strokeWidth="2" />
          ))}
        </g>
      )}

      {/* Lawn Area */}
      <rect
        x="0"
        y="205"
        width="800"
        height="255"
        fill={isBefore ? turfMain : `url(#stripes-${state}-${variant})`}
      />

      {/* Landscape Mulch Bed */}
      <path
        d={
          variant === 'washington'
            ? 'M 0 205 L 800 205 L 800 265 Q 520 230 280 285 L 0 320 Z'
            : isBefore
              ? 'M 0 210 Q 220 265 405 248 T 800 260 L 800 205 L 0 205 Z'
              : 'M 0 210 Q 230 250 400 238 T 800 245 L 800 205 L 0 205 Z'
        }
        fill={bedColor}
      />

      {/* Walkway or Stone Path */}
      {variant === 'hemlock' && (
        <path
          d="M 378 214 L 416 214 L 475 460 L 325 460 Z"
          fill={isBefore ? '#ABA396' : '#D9D4CA'}
          stroke={isBefore ? 'none' : '#2C1F17'}
          strokeWidth="2"
        />
      )}
      {variant === 'washington' && (
        <path
          d="M 615 214 L 655 214 L 740 460 L 560 460 Z"
          fill={isBefore ? '#ABA396' : '#D9D4CA'}
          stroke={isBefore ? 'none' : '#2C1F17'}
          strokeWidth="2"
        />
      )}
      {variant === 'pawtucket' && (
        <g fill={isBefore ? '#9E978B' : '#DFDBD2'} stroke="#3A2E25" strokeWidth="1.5">
          <rect x="260" y="255" width="280" height="110" rx="8" />
        </g>
      )}

      {/* Shrubs along Foundation */}
      {isBefore ? (
        <g fill="#5D6B3C">
          <ellipse cx="215" cy="212" rx="45" ry="28" />
          <ellipse cx="315" cy="215" rx="42" ry="30" />
          <ellipse cx="485" cy="214" rx="46" ry="32" />
          <ellipse cx="590" cy="216" rx="50" ry="29" />
        </g>
      ) : (
        <g fill="#2E6F3E" stroke="#1E3D2F" strokeWidth="1.5">
          <circle cx="215" cy="212" r="22" />
          <circle cx="268" cy="212" r="19" />
          <circle cx="322" cy="212" r="20" />
          <circle cx="478" cy="212" r="20" />
          <circle cx="532" cy="212" r="19" />
          <circle cx="585" cy="212" r="22" />
        </g>
      )}

      {/* Heavy Fallen Leaves in BEFORE state */}
      {isBefore && (
        <g>
          {[
            [60, 250], [95, 275], [140, 260], [180, 310], [230, 290], [260, 340],
            [310, 270], [490, 285], [530, 310], [580, 265], [630, 330], [690, 295],
            [730, 355], [115, 370], [190, 395], [275, 410], [520, 395], [610, 415],
            [680, 385], [75, 420], [410, 330], [385, 390], [440, 425], [150, 335],
            [555, 355], [645, 275], [740, 265], [340, 360], [465, 305], [220, 245],
          ].map(([cx, cy], idx) => (
            <g key={idx} transform={`translate(${cx}, ${cy}) rotate(${(idx * 47) % 360})`}>
              <ellipse
                rx="16"
                ry="8"
                fill={idx % 3 === 0 ? '#C86D28' : idx % 2 === 0 ? '#D98E32' : '#8C4A1C'}
                opacity="0.9"
              />
              <ellipse rx="11" ry="5" cx="10" cy="4" fill="#B55D1E" opacity="0.85" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
};

export const GreenDreamConcept: React.FC = () => {
  const [season, setSeason] = useState<GreenDreamSeason>('fall');
  const seasonalConfig = getSeasonalConfig(season);

  // Active Before/After project & slider percentages for all 4 projects
  const [sliderValues, setSliderValues] = useState<Record<string, number>>({
    'hemlock-attleboro': 52,
    'south-washington-na': 48,
    'rehoboth-cleanup': 55,
    'pawtucket-k9': 50,
  });

  // Town filter for Instagram masonry grid
  const [townFilter, setTownFilter] = useState<string>('All');
  const filteredJobs = filterGreenDreamJobsByTown(INSTAGRAM_JOBS, townFilter);

  // Interactive Map active town
  const [activeTownId, setActiveTownId] = useState<string>('attleboro');
  const activeTown = TOWN_NODES.find((t) => t.id === activeTownId) || TOWN_NODES[2];

  // Quote Form state
  const [quoteName, setQuoteName] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quoteTown, setQuoteTown] = useState('Attleboro, MA');
  const [quoteServices, setQuoteServices] = useState<string[]>(['Fall Cleanups']);
  const [quoteContact, setQuoteContact] = useState<'Call' | 'Text' | 'Email'>('Text');
  const [quoteMessage, setQuoteMessage] = useState('');
  const [quotePhotoName, setQuotePhotoName] = useState('');
  const [quoteErrors, setQuoteErrors] = useState<Record<string, string>>({});
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const handleSelectServiceForQuote = (serviceLabel: string, townOverride?: string) => {
    setQuoteSubmitted(false);
    setQuoteServices((prev) => (prev.includes(serviceLabel) ? prev : [...prev, serviceLabel]));
    if (townOverride) {
      setQuoteTown(townOverride);
    }
    const el = document.getElementById('gd-quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleServiceCheckbox = (serviceLabel: string) => {
    setQuoteSubmitted(false);
    setQuoteServices((prev) =>
      prev.includes(serviceLabel) ? prev.filter((s) => s !== serviceLabel) : [...prev, serviceLabel]
    );
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateGreenDreamQuote({
      name: quoteName,
      phone: quotePhone,
      email: quoteEmail,
      town: quoteTown,
      services: quoteServices,
      preferredContact: quoteContact,
      message: quoteMessage,
      photoName: quotePhotoName,
    });
    setQuoteErrors(validation.errors);
    if (validation.valid) {
      setQuoteSubmitted(true);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF7F0] text-[#3A2E25] font-body selection:bg-[#1E3D2F] selection:text-[#FAF7F0]">
      {/* 1. STICKY HEADER — Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-8 px-6 lg:px-12 py-4 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#1E3D2F]/10">
        <a
          href="#top"
          className="font-serif-display text-xl font-bold tracking-tight text-[#1E3D2F] whitespace-nowrap shrink-0"
        >
          Green Dream Landscapes
        </a>

        <nav
          aria-label="Green Dream Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3A2E25]"
        >
          <a href="#gd-services" className="hover:text-[#1E3D2F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            Services
          </a>
          <a href="#gd-work" className="hover:text-[#1E3D2F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            Our Work
          </a>
          <a href="#gd-areas" className="hover:text-[#1E3D2F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            Areas
          </a>
          <a href="#gd-about" className="hover:text-[#1E3D2F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            About
          </a>
          <a href="#gd-quote" className="hover:text-[#1E3D2F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            Get a Quote
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#gd-quote"
            className="px-5 py-2.5 text-sm font-semibold text-[#FAF7F0] bg-[#1E3D2F] rounded-xl hover:bg-[#2A5441] transition-colors whitespace-nowrap shrink-0"
          >
            Get a Free Quote
          </a>
        </div>
      </header>

      {/* 2. SEASONAL HERO */}
      <section className="relative overflow-hidden bg-[#1E3D2F] text-[#FAF7F0] pt-10 pb-16 lg:py-20 px-6 lg:px-12">
        {/* Subtle falling-leaf particles during Fall season only */}
        {seasonalConfig.showFallingLeaves && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <span className="animate-leaf-drift absolute top-4 left-[12%] text-[#D98E32]/40 text-lg">🍂</span>
            <span
              className="animate-leaf-drift absolute top-10 left-[48%] text-[#D98E32]/30 text-base"
              style={{ animationDelay: '3.2s' }}
            >
              🍁
            </span>
            <span
              className="animate-leaf-drift absolute top-6 left-[82%] text-[#5FA35A]/35 text-lg"
              style={{ animationDelay: '6.1s' }}
            >
              🍃
            </span>
          </div>
        )}

        <div className="max-w-7xl mx-auto">
          {/* Interactive Seasonal Banner Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#FAF7F0]/15">
            <div className="flex items-center gap-3 text-sm">
              <Leaf className="w-4 h-4 text-[#D98E32] shrink-0" />
              <span className="font-medium text-[#FAF7F0]">{seasonalConfig.bannerText}</span>
              <span aria-hidden="true" className="text-[#FAF7F0]/40">·</span>
              <span className="text-[#E6F2E1]/80 hidden sm:inline">{seasonalConfig.subNote}</span>
            </div>

            {/* Interactive Seasonal Mode Control */}
            <div
              role="group"
              aria-label="Preview Seasonal Hero Mode"
              className="flex items-center gap-1 p-1 bg-[#142B21] rounded-lg border border-[#FAF7F0]/15"
            >
              {(['fall', 'spring', 'summer'] as GreenDreamSeason[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSeason(mode)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    season === mode
                      ? 'bg-[#D98E32] text-[#1E3D2F] font-semibold'
                      : 'text-[#E6F2E1]/75 hover:text-white'
                  }`}
                >
                  {mode === 'fall' ? 'Fall Season' : mode === 'spring' ? 'Spring Mode' : 'Summer Mode'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-mono-code tracking-wider uppercase text-[#E6F2E1]/80 mb-3">
                Attleboro, MA &amp; Surrounding MA / RI Towns · @greendream.landscapes
              </p>

              <h1
                className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-[#FAF7F0] mb-6"
                style={{ textWrap: 'balance' }}
              >
                Your yard, <em className="italic font-normal text-[#E6F2E1]">dreamed</em> green.
              </h1>

              <p className="text-lg text-[#E6F2E1]/90 leading-relaxed max-w-2xl mb-8">
                Owner-operated fall cleanups and yard transformations across Attleboro, North Attleboro, Plainville,
                Seekonk, Rehoboth, Pawtucket &amp; Lincoln. Every yard gets hands-on care from start to finish.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <a
                  href="#gd-quote"
                  className="px-6 py-3.5 text-base font-semibold text-[#1E3D2F] bg-[#D98E32] hover:bg-[#E59B3E] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Get a Free Quote
                </a>
                <a
                  href="#gd-work"
                  className="px-6 py-3.5 text-base font-semibold text-[#FAF7F0] border border-[#FAF7F0]/30 hover:bg-[#FAF7F0]/10 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  See Our Work
                </a>
              </div>

              {/* Unboxed Trust Metadata (Zero-Pill Rule) */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#E6F2E1]/85 pt-4 border-t border-[#FAF7F0]/15">
                <span>Owner-operated by Brianna</span>
                <span aria-hidden="true">·</span>
                <span>Serving MA &amp; RI</span>
                <span aria-hidden="true">·</span>
                <span>Before &amp; afters on every job</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D98E32] font-medium">[CONFIRM: Licensed &amp; Insured]</span>
              </div>
            </div>

            {/* Hero Featured Transformation Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 rounded-[20px] overflow-hidden border border-[#FAF7F0]/20 bg-[#142B21] flex flex-col justify-between">
                <div className="h-64 sm:h-72 w-full relative">
                  <YardVisualLayer state="after" variant="washington" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B21] via-transparent to-transparent" />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#E6F2E1]/80 mb-2">
                    <span>Featured Transformation</span>
                    <span aria-hidden="true">·</span>
                    <span>North Attleboro, MA</span>
                    <span aria-hidden="true">·</span>
                    <span>South Washington St</span>
                  </div>
                  <p className="text-base font-medium text-[#FAF7F0] leading-snug mb-4">
                    “Long and Beautiful yard transformation today in North Attleboro Mass. She was very happy with the
                    outcome. Right on South Washington Street!!”
                  </p>
                  <div className="flex items-center justify-between text-xs text-[#E6F2E1]/75">
                    <span>Posted by Owner Brianna · 66 Instagram Posts</span>
                    <a
                      href="https://www.instagram.com/greendream.landscapes/p/DaOnc2zjjlG/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#D98E32] hover:underline font-medium whitespace-nowrap shrink-0"
                    >
                      View Instagram Post <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section id="gd-services" className="py-16 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono-code uppercase tracking-wider text-[#5FA35A] mb-2">
            Seasonal &amp; Year-Round Yard Care
          </p>
          <h2
            className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1E3D2F] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Fall cleanup in Attleboro, MA &amp; landscaping <em className="italic font-normal">North Attleboro</em>.
          </h2>
          <p className="text-base text-[#3A2E25]/85 leading-relaxed">
            Built directly from Brianna’s real completed work across Bristol County, MA and northern Rhode Island.
            Anything marked <strong>[CONFIRM]</strong> is flagged for Brianna’s sign-off before launch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Primary Service 01: Fall Cleanups (col-span-6) */}
          <div className="lg:col-span-6 rounded-[20px] bg-white border border-[#1E3D2F]/15 overflow-hidden flex flex-col justify-between p-7">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-[#D98E32] mb-3">
                <span>01. Most Booked This Season</span>
                <span>Oct – Dec Peak Window</span>
              </div>
              <h3 className="font-serif-display text-2xl font-bold text-[#1E3D2F] mb-3">
                Fall Cleanups &amp; Leaf Removal
              </h3>
              <p className="text-sm text-[#3A2E25]/85 leading-relaxed mb-5">
                Leaves pile up fast on wooded Attleboro, Rehoboth, and Lincoln lots. Brianna handles full property blow-outs,
                garden bed clearing, and clean haul-away so your lawn breathes through winter.
              </p>
              <ul className="space-y-2.5 text-sm text-[#3A2E25] mb-6">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#5FA35A] shrink-0 mt-0.5" />
                  <span>Complete leaf clearing across turf, fences, patios &amp; stone walls</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#5FA35A] shrink-0 mt-0.5" />
                  <span>Perennial &amp; foundation bed cleanup + final clean sweep</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#5FA35A] shrink-0 mt-0.5" />
                  <span>Curbside or full haul-away [CONFIRM exact inclusions with Brianna]</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[#1E3D2F]/10 flex items-center justify-between">
              <span className="text-xs text-[#3A2E25]/70">Recent: Hemlock Dr, Plainville, Seekonk &amp; Lincoln</span>
              <button
                type="button"
                onClick={() => handleSelectServiceForQuote('Fall Cleanups')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3D2F] hover:text-[#D98E32] transition-colors whitespace-nowrap shrink-0"
              >
                Get a quote for this <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Primary Service 02: Yard Transformations (col-span-6) */}
          <div className="lg:col-span-6 rounded-[20px] bg-white border border-[#1E3D2F]/15 overflow-hidden flex flex-col justify-between p-7">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-[#5FA35A] mb-3">
                <span>02. Full Property Makeovers</span>
                <span>Spring · Summer · Fall</span>
              </div>
              <h3 className="font-serif-display text-2xl font-bold text-[#1E3D2F] mb-3">
                Yard Transformations &amp; Makeovers
              </h3>
              <p className="text-sm text-[#3A2E25]/85 leading-relaxed mb-5">
                Overgrown beds or tired curb appeal? We reshape borders, clear brush, trim shrubs, and restore long suburban
                yards—like our South Washington Street transformation in North Attleboro.
              </p>
              <ul className="space-y-2.5 text-sm text-[#3A2E25] mb-6">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#5FA35A] shrink-0 mt-0.5" />
                  <span>Overgrown bed reclamation, weeding &amp; crisp border edging</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#5FA35A] shrink-0 mt-0.5" />
                  <span>Hedge, bush &amp; ornamental shrub shaping</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#5FA35A] shrink-0 mt-0.5" />
                  <span>Before &amp; after photo documentation on every single project</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[#1E3D2F]/10 flex items-center justify-between">
              <span className="text-xs text-[#3A2E25]/70">Featured: South Washington St, North Attleboro</span>
              <button
                type="button"
                onClick={() => handleSelectServiceForQuote('Yard Transformations')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3D2F] hover:text-[#D98E32] transition-colors whitespace-nowrap shrink-0"
              >
                Get a quote for this <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 03: Year-Round Services to Confirm with Brianna (col-span-12) */}
          <div className="lg:col-span-12 rounded-[20px] bg-[#E6F2E1] border border-[#1E3D2F]/15 p-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-mono-code uppercase text-[#1E3D2F] mb-1">
                  03. Seasonal Landscaping Menu — [CONFIRM FULL SERVICE LIST WITH BRIANNA]
                </p>
                <h3 className="font-serif-display text-2xl font-bold text-[#1E3D2F]">
                  Spring, Summer &amp; Routine Yard Care
                </h3>
                <p className="text-sm text-[#3A2E25]/85 mt-1">
                  Brianna’s Instagram shows year-round activity since September 2025 (including March–June 2026 posts).
                  Select any service below to pre-fill your quote request:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  name: 'Spring Cleanups [CONFIRM]',
                  desc: 'Winter branch & leaf clearing, bed prep, and early-season lawn wake-up (seen in Mar 2026 posts).',
                },
                {
                  name: 'Lawn Mowing & Maintenance [CONFIRM]',
                  desc: 'Recurring weekly or bi-weekly mowing, string trimming, and hard-surface blowing.',
                },
                {
                  name: 'Mulching & Bed Edging [CONFIRM]',
                  desc: 'Fresh bark mulch installation and deep spade-cut edges along driveways and walkways.',
                },
                {
                  name: 'Hedge & Shrub Trimming [CONFIRM]',
                  desc: 'Clean shaping for foundation bushes, privacy hedges, and ornamental shrubs.',
                },
                {
                  name: 'Planting & Softscaping [CONFIRM]',
                  desc: 'Seasonal annuals, perennials, and fresh shrub plantings for instant curb appeal.',
                },
                {
                  name: 'Snow Removal [CONFIRM]',
                  desc: 'Ask Brianna whether she offers winter driveway/walkway clearing in Attleboro.',
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl bg-[#FAF7F0] border border-[#1E3D2F]/10 p-5 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-semibold text-base text-[#1E3D2F] mb-1.5">{item.name}</h4>
                    <p className="text-xs text-[#3A2E25]/80 leading-relaxed mb-4">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectServiceForQuote(item.name)}
                    className="self-start inline-flex items-center gap-1 text-xs font-semibold text-[#1E3D2F] hover:text-[#D98E32] transition-colors whitespace-nowrap shrink-0"
                  >
                    Get a quote for this <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR WORK: INTERACTIVE BEFORE/AFTER SHOWCASE & REAL INSTAGRAM MASONRY */}
      <section id="gd-work" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#E6F2E1]/65 border-y border-[#1E3D2F]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono-code uppercase tracking-wider text-[#1E3D2F] mb-2">
                Interactive Before &amp; After Comparisons
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1E3D2F]">
                Real yards. Real <em className="italic font-normal">neighbours</em>.
              </h2>
              <p className="text-base text-[#3A2E25]/85 mt-2 max-w-2xl">
                Drag any slider below to compare the before and after transformation from Brianna’s multi-photo Instagram
                carousels across Attleboro, North Attleboro, Rehoboth, and Pawtucket.
              </p>
            </div>
            <a
              href="https://www.instagram.com/greendream.landscapes/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF7F0] bg-[#1E3D2F] rounded-xl hover:bg-[#2A5441] transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="w-4 h-4" />
              Follow @greendream.landscapes
            </a>
          </div>

          {/* 4 Interactive Before/After Drag Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {BEFORE_AFTER_PROJECTS.map((proj) => {
              const splitPos = sliderValues[proj.id] ?? 50;
              return (
                <div
                  key={proj.id}
                  className="rounded-[20px] bg-[#FAF7F0] border border-[#1E3D2F]/15 overflow-hidden flex flex-col justify-between"
                >
                  {/* Interactive Visual Comparison Container */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#1E3D2F] select-none">
                    {/* AFTER Layer (Full width underneath) */}
                    <div className="absolute inset-0">
                      <YardVisualLayer state="after" variant={proj.variant} />
                    </div>

                    {/* BEFORE Layer (Clipped by slider percentage) */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
                    >
                      <YardVisualLayer state="before" variant={proj.variant} />
                    </div>

                    {/* Vertical Divider Handle */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 w-0.5 bg-white shadow"
                      style={{ left: `${splitPos}%` }}
                    >
                      <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1E3D2F] text-[#FAF7F0] border-2 border-white flex items-center justify-center shadow-md">
                        <SlidersHorizontal className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Top Corners Before / After Text Labels */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#3A2E25]/85 text-[#FAF7F0] text-xs font-mono-code">
                      BEFORE
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#1E3D2F]/90 text-[#FAF7F0] text-xs font-mono-code">
                      AFTER
                    </div>

                    {/* Accessible Range Input overlaying the image for touch & mouse drag */}
                    <label htmlFor={`slider-${proj.id}`} className="sr-only">
                      Compare before and after for {proj.title}
                    </label>
                    <input
                      id={`slider-${proj.id}`}
                      type="range"
                      min={5}
                      max={95}
                      value={splitPos}
                      onChange={(e) =>
                        setSliderValues((prev) => ({
                          ...prev,
                          [proj.id]: Number(e.target.value),
                        }))
                      }
                      aria-label={`Before and after comparison slider for ${proj.title}`}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                    />
                  </div>

                  {/* Card Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#3A2E25]/70 mb-2">
                        <span className="font-semibold text-[#1E3D2F]">
                          {proj.town}, {proj.state}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{proj.serviceType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{proj.date}</span>
                      </div>

                      <h3 className="font-serif-display text-xl font-bold text-[#1E3D2F] mb-2">{proj.title}</h3>
                      <p className="text-sm italic text-[#3A2E25] mb-4">“{proj.caption}”</p>

                      <div className="grid grid-cols-2 gap-3 text-xs bg-[#E6F2E1]/60 p-3.5 rounded-xl mb-4">
                        <div>
                          <span className="font-semibold text-[#3A2E25] block mb-0.5">Before:</span>
                          <span className="text-[#3A2E25]/80">{proj.beforeSummary}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#1E3D2F] block mb-0.5">After:</span>
                          <span className="text-[#3A2E25]/80">{proj.afterSummary}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#1E3D2F]/10 text-xs">
                      <a
                        href={proj.postUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#1E3D2F] hover:underline whitespace-nowrap shrink-0"
                      >
                        Instagram Post <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectServiceForQuote(
                            proj.serviceType.includes('Transformation') ? 'Yard Transformations' : 'Fall Cleanups',
                            `${proj.town}, ${proj.state}`
                          )
                        }
                        className="font-semibold text-[#D98E32] hover:underline whitespace-nowrap shrink-0"
                      >
                        Request similar cleanup →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Instagram Feed Grid with Town Filter Controls */}
          <div className="pt-8 border-t border-[#1E3D2F]/15">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#1E3D2F]">
                  Recent Jobs from @greendream.landscapes
                </h3>
                <p className="text-sm text-[#3A2E25]/80">
                  66 posts · Active since Sept 2025 · Filter real jobs by town:
                </p>
              </div>

              {/* Interactive Filter Controls */}
              <div
                role="group"
                aria-label="Filter jobs by town"
                className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FAF7F0] rounded-xl border border-[#1E3D2F]/15"
              >
                {['All', 'Attleboro', 'North Attleboro', 'Plainville', 'Rehoboth', 'Pawtucket', 'Lincoln'].map(
                  (town) => (
                    <button
                      key={town}
                      type="button"
                      onClick={() => setTownFilter(town)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        townFilter === town
                          ? 'bg-[#1E3D2F] text-[#FAF7F0]'
                          : 'text-[#3A2E25] hover:bg-[#E6F2E1]'
                      }`}
                    >
                      {town}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-[20px] bg-[#FAF7F0] border border-[#1E3D2F]/15 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5FA35A] font-medium mb-2">
                      <span>
                        {job.town}, {job.state}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{job.service}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#3A2E25]/65">{job.date}</span>
                    </div>
                    <p className="text-base font-medium text-[#1E3D2F] leading-snug mb-3">“{job.caption}”</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#1E3D2F]/10 text-xs">
                    <a
                      href={job.postUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#3A2E25]/80 hover:text-[#1E3D2F] font-medium whitespace-nowrap shrink-0"
                    >
                      Open Post <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleSelectServiceForQuote('Fall Cleanups', `${job.town}, ${job.state}`)}
                      className="text-[#1E3D2F] font-semibold hover:text-[#D98E32] whitespace-nowrap shrink-0"
                    >
                      Book in {job.town.split(' ')[0]} →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. AREAS WE SERVE (INTERACTIVE MA & RI TOWN MAP) */}
      <section id="gd-areas" className="py-16 lg:py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-mono-code uppercase tracking-wider text-[#5FA35A] mb-2">
            Local Service Area · Massachusetts &amp; Rhode Island
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1E3D2F] mb-3">
            Proudly working across <em className="italic font-normal">MA &amp; RI</em>.
          </h2>
          <p className="text-base text-[#3A2E25]/85">
            Click any town pin on the map (or select a town button below) to see Brianna’s real completed work in that
            community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive SVG Map of Attleboro MA & Northern RI Border */}
          <div className="lg:col-span-7 rounded-[20px] bg-[#1E3D2F] text-[#FAF7F0] p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#E6F2E1]/80 mb-4">
              <span>Interactive Service Map · Bristol County MA &amp; Providence County RI</span>
              <span>Home Base: Attleboro, MA</span>
            </div>

            <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-[#163024] border border-[#FAF7F0]/15 overflow-hidden">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Subtle State Border Line between MA and RI */}
                <path
                  d="M 5 45 L 48 45 L 52 88"
                  fill="none"
                  stroke="#5FA35A"
                  strokeWidth="0.6"
                  strokeDasharray="2 2"
                />
                <text x="72" y="14" fill="#E6F2E1" opacity="0.35" fontSize="4.5" fontWeight="bold">
                  MASSACHUSETTS
                </text>
                <text x="10" y="90" fill="#E6F2E1" opacity="0.35" fontSize="4.5" fontWeight="bold">
                  RHODE ISLAND
                </text>

                {/* Connecting Lines from Attleboro Home Base */}
                {TOWN_NODES.map((node) => (
                  <line
                    key={`line-${node.id}`}
                    x1={58}
                    y1={44}
                    x2={node.x}
                    y2={node.y}
                    stroke="#5FA35A"
                    strokeWidth="0.4"
                    opacity="0.45"
                  />
                ))}
              </svg>

              {/* Interactive Pin Buttons */}
              {TOWN_NODES.map((node) => {
                const isSelected = node.id === activeTown.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveTownId(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    aria-label={`Inspect jobs in ${node.name}, ${node.state}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-transform flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#D98E32] text-[#1E3D2F] scale-110 shadow-lg z-20'
                        : node.isHomeBase
                          ? 'bg-[#5FA35A] text-[#1E3D2F] hover:scale-105 z-10'
                          : 'bg-[#FAF7F0] text-[#1E3D2F] hover:bg-[#E6F2E1] z-10'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {node.name} ({node.state})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Town Selector Bar for Mobile & Accessibility */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-[#FAF7F0]/15">
              {TOWN_NODES.map((node) => (
                <button
                  key={`chip-${node.id}`}
                  type="button"
                  onClick={() => setActiveTownId(node.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTown.id === node.id
                      ? 'bg-[#D98E32] text-[#1E3D2F] font-semibold'
                      : 'bg-[#163024] text-[#E6F2E1] hover:bg-[#234736]'
                  }`}
                >
                  {node.name}, {node.state}
                </button>
              ))}
            </div>
          </div>

          {/* Active Town Job Spotlight Panel */}
          <div className="lg:col-span-5 rounded-[20px] bg-white border border-[#1E3D2F]/15 p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-code text-[#5FA35A] uppercase mb-2">
                <span>
                  {activeTown.isHomeBase ? 'Home Base Town' : `${activeTown.state} Service Area`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeTown.landmark}</span>
              </div>

              <h3 className="font-serif-display text-3xl font-bold text-[#1E3D2F] mb-3">
                {activeTown.name}, {activeTown.state}
              </h3>

              <div className="rounded-2xl bg-[#E6F2E1]/70 p-5 mb-6">
                <p className="text-xs font-mono-code text-[#1E3D2F]/75 mb-1">
                  Verified Instagram Job ({activeTown.date})
                </p>
                <p className="text-base font-medium text-[#1E3D2F] mb-3">“{activeTown.caption}”</p>
                <a
                  href={activeTown.postUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3D2F] hover:underline whitespace-nowrap shrink-0"
                >
                  See this {activeTown.name} project on Instagram <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="text-sm text-[#3A2E25]/85 space-y-2 mb-6">
                <p className="font-semibold text-[#1E3D2F]">All 7 Confirmed Service Towns:</p>
                <p>
                  <strong>Massachusetts:</strong> Attleboro (incl. Hemlock Drive), North Attleboro (South Washington
                  Street), Plainville, Seekonk, Rehoboth.
                </p>
                <p>
                  <strong>Rhode Island:</strong> Pawtucket, Lincoln.
                </p>
                <p className="text-xs text-[#3A2E25]/70 pt-1">
                  Don’t see your town? Ask, we may still come to you. <strong>[CONFIRM service radius with Brianna]</strong>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSelectServiceForQuote('Fall Cleanups', `${activeTown.name}, ${activeTown.state}`)}
              className="w-full py-3.5 px-5 rounded-xl bg-[#1E3D2F] text-[#FAF7F0] font-semibold text-sm hover:bg-[#2A5441] transition-colors whitespace-nowrap shrink-0"
            >
              Get a Free Quote in {activeTown.name}, {activeTown.state}
            </button>
          </div>
        </div>
      </section>

      {/* 6. MEET BRIANNA (ABOUT) & 7. HOW IT WORKS */}
      <section id="gd-about" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#E6F2E1] border-y border-[#1E3D2F]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            {/* Owner Portrait Card referencing Nov 12, 2026 Post */}
            <div className="lg:col-span-5">
              <div className="rounded-[20px] bg-[#1E3D2F] text-[#FAF7F0] p-7 border border-[#1E3D2F]/20">
                <div className="flex items-center justify-between text-xs text-[#E6F2E1]/75 mb-4">
                  <span>Nov 12, 2026 Instagram Feature</span>
                  <span>@greendream.landscapes</span>
                </div>

                {/* Illustrated Owner Feature Portrait Slot */}
                <div className="rounded-2xl bg-gradient-to-br from-[#274F3D] to-[#142B21] p-6 mb-5 border border-[#FAF7F0]/15 text-center">
                  <div className="w-20 h-20 rounded-full bg-[#D98E32] text-[#1E3D2F] font-serif-display text-3xl font-bold flex items-center justify-center mx-auto mb-4 shadow-md">
                    B
                  </div>
                  <p className="font-serif-display text-xl font-bold text-[#FAF7F0]">“Owner Brianna 🫶🙏”</p>
                  <p className="text-xs text-[#E6F2E1]/80 mt-1">
                    Hands-on owner &amp; operator · Active on Instagram since Sept 2025
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <a
                    href="https://www.instagram.com/greendream.landscapes/p/DfqDSM4OOaX/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#D98E32] hover:underline font-medium whitespace-nowrap shrink-0"
                  >
                    Owner Brianna Post <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.instagram.com/greendream.landscapes/reel/DaySNRsOVFQ/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#E6F2E1] hover:underline font-medium whitespace-nowrap shrink-0"
                  >
                    “GreenDream Baby🙏” Reel <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Meet Brianna Story Copy */}
            <div className="lg:col-span-7">
              <p className="text-xs font-mono-code uppercase tracking-wider text-[#1E3D2F] mb-2">
                Meet the Owner
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1E3D2F] mb-5">
                Owner-operated. On every yard, <em className="italic font-normal">start to finish</em>.
              </h2>

              <p className="text-lg text-[#3A2E25] leading-relaxed mb-4">
                “Green Dream is owner-operated by Brianna. Every yard gets the same care as if it were my own, and I’m on
                every job, start to finish.”
              </p>

              <div className="rounded-xl bg-[#FAF7F0] border border-[#1E3D2F]/15 p-4 text-xs text-[#3A2E25]/85 mb-6">
                <strong>[ASK BRIANNA FOR 3–4 PERSONAL LINES]:</strong> Why she started Green Dream Landscapes, how many
                seasons she has been working in the trade, team size, and whether she wants to highlight licensing &amp;
                insurance details here.
              </div>

              {/* Handwritten Signature used once */}
              <div className="flex items-center gap-4">
                <span className="font-script text-4xl text-[#1E3D2F]">Brianna 🫶</span>
                <span className="text-xs text-[#3A2E25]/70">Founder, Green Dream Landscapes · Attleboro, MA</span>
              </div>
            </div>
          </div>

          {/* 7. HOW IT WORKS (3 STEPS) */}
          <div className="pt-12 border-t border-[#1E3D2F]/15">
            <h3 className="font-serif-display text-2xl font-bold text-[#1E3D2F] mb-8">
              How It Works — From Leaf Pile to Clean Lawn in 3 Steps
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  num: '01.',
                  title: 'Send a few photos or your address',
                  body: 'Fill out the quick form below (and attach a quick phone photo of your yard if you have one) for fast, no-pressure pricing.',
                },
                {
                  num: '02.',
                  title: 'We schedule your cleanup',
                  body: 'Brianna confirms your date and scope. We often complete multi-yard routes across neighbouring towns like Plainville & Seekonk.',
                },
                {
                  num: '03.',
                  title: 'Come home to a yard you’re proud of',
                  body: 'Every leaf and branch cleared, crisp edges restored, and before & after photos included so you can see the difference immediately.',
                },
              ].map((step) => (
                <div key={step.num} className="rounded-[20px] bg-[#FAF7F0] border border-[#1E3D2F]/15 p-6">
                  <span className="font-mono-code text-sm font-semibold text-[#D98E32] block mb-2">{step.num}</span>
                  <h4 className="font-serif-display text-xl font-bold text-[#1E3D2F] mb-2">{step.title}</h4>
                  <p className="text-sm text-[#3A2E25]/85 leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. REVIEWS (HONEST PLACEHOLDER + REAL CAPTION PROOF) */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#5FA35A] mb-2">
              Neighbour Feedback &amp; Social Proof
            </p>
            <h2 className="font-serif-display text-3xl font-bold text-[#1E3D2F]">
              What MA &amp; RI homeowners say
            </h2>
          </div>
          <span className="text-xs font-mono-code text-[#3A2E25]/70">
            [CONFIRM Google Business Profile link or recommend creating one]
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              slot: '[ADD REAL GOOGLE / FACEBOOK REVIEW #1]',
              context: 'North Attleboro, MA · South Washington Street Transformation',
              note: 'From Brianna’s June 30, 2026 post: “She was very happy with the outcome. Right on South Washington Street!!” — Replace with direct homeowner quote once confirmed.',
            },
            {
              slot: '[ADD REAL GOOGLE / FACEBOOK REVIEW #2]',
              context: 'Pawtucket, RI · Fall Cleanup for Local K9 Officer',
              note: 'From Brianna’s Nov 17, 2026 post: “Another great fall cleanup! Worked for a Pawtucket k9 Officer” — Ask Brianna for a 1-sentence quote from this client.',
            },
            {
              slot: '[ADD REAL GOOGLE / FACEBOOK REVIEW #3]',
              context: 'Attleboro / Rehoboth, MA · Fall Leaf Cleanup',
              note: 'Placeholder card ready for Brianna’s first 3 real client quotes with first name and town. Zero invented reviews.',
            },
          ].map((rev) => (
            <div
              key={rev.slot}
              className="rounded-[20px] bg-white border border-[#1E3D2F]/15 p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-mono-code text-[#D98E32] font-semibold mb-2">{rev.slot}</p>
                <p className="text-sm text-[#3A2E25]/85 leading-relaxed mb-4">{rev.note}</p>
              </div>
              <div className="pt-3 border-t border-[#1E3D2F]/10 text-xs font-medium text-[#1E3D2F]">
                {rev.context}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. GET A FREE QUOTE (CONVERSION SECTION) */}
      <section id="gd-quote" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#1E3D2F] text-[#FAF7F0]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#D98E32] mb-2">
              Booking Fast for Fall — Grab Your Spot
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#FAF7F0] mb-3">
              Let’s make your yard a <em className="italic font-normal text-[#E6F2E1]">Green Dream</em>.
            </h2>
            <p className="text-base text-[#E6F2E1]/85">
              Tell Brianna which town you’re in and what your yard needs. Attach a photo for even faster pricing.
            </p>
          </div>

          {quoteSubmitted ? (
            <div
              role="status"
              className="rounded-[20px] bg-[#E6F2E1] text-[#1E3D2F] p-8 text-center border border-[#5FA35A]"
            >
              <h3 className="font-serif-display text-2xl font-bold mb-2">
                Thanks! Brianna will be in touch shortly 🌿
              </h3>
              <p className="text-sm text-[#3A2E25] mb-6">
                Request received for <strong>{quoteName}</strong> in <strong>{quoteTown}</strong> (
                {quoteServices.join(', ')}) via <strong>{quoteContact}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setQuoteSubmitted(false)}
                className="px-5 py-2.5 rounded-xl bg-[#1E3D2F] text-[#FAF7F0] text-sm font-semibold hover:bg-[#2A5441] transition-colors"
              >
                Send Another Quote Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleQuoteSubmit}
              noValidate
              className="rounded-[20px] bg-[#FAF7F0] text-[#3A2E25] p-6 sm:p-10 shadow-xl space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="gd-name" className="block text-xs font-semibold uppercase tracking-wider text-[#1E3D2F] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="gd-name"
                    type="text"
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#1E3D2F]/25 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3D2F]"
                  />
                  {quoteErrors.name && <p className="text-xs text-red-700 mt-1">{quoteErrors.name}</p>}
                </div>

                <div>
                  <label htmlFor="gd-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#1E3D2F] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="gd-phone"
                    type="tel"
                    value={quotePhone}
                    onChange={(e) => setQuotePhone(e.target.value)}
                    placeholder="e.g. 508-555-0192"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#1E3D2F]/25 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3D2F]"
                  />
                  {quoteErrors.phone && <p className="text-xs text-red-700 mt-1">{quoteErrors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="gd-email" className="block text-xs font-semibold uppercase tracking-wider text-[#1E3D2F] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="gd-email"
                    type="email"
                    value={quoteEmail}
                    onChange={(e) => setQuoteEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#1E3D2F]/25 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3D2F]"
                  />
                  {quoteErrors.email && <p className="text-xs text-red-700 mt-1">{quoteErrors.email}</p>}
                </div>

                <div>
                  <label htmlFor="gd-town" className="block text-xs font-semibold uppercase tracking-wider text-[#1E3D2F] mb-1.5">
                    Town (MA &amp; RI) *
                  </label>
                  <select
                    id="gd-town"
                    value={quoteTown}
                    onChange={(e) => setQuoteTown(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#1E3D2F]/25 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3D2F]"
                  >
                    <option value="Attleboro, MA">Attleboro, MA</option>
                    <option value="North Attleboro, MA">North Attleboro, MA</option>
                    <option value="Plainville, MA">Plainville, MA</option>
                    <option value="Seekonk, MA">Seekonk, MA</option>
                    <option value="Rehoboth, MA">Rehoboth, MA</option>
                    <option value="Pawtucket, RI">Pawtucket, RI</option>
                    <option value="Lincoln, RI">Lincoln, RI</option>
                    <option value="Other Nearby Town">Other Nearby Town</option>
                  </select>
                </div>
              </div>

              {/* Service Checkboxes */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#1E3D2F] mb-2">
                  Services Needed *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    'Fall Cleanups',
                    'Yard Transformations',
                    'Spring Cleanups [CONFIRM]',
                    'Lawn Mowing & Maintenance [CONFIRM]',
                    'Mulching & Bed Edging [CONFIRM]',
                    'Hedge & Shrub Trimming [CONFIRM]',
                  ].map((svc) => {
                    const checked = quoteServices.includes(svc);
                    return (
                      <label
                        key={svc}
                        className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#E6F2E1] border-[#1E3D2F] text-[#1E3D2F]'
                            : 'bg-white border-[#1E3D2F]/20 text-[#3A2E25]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleServiceCheckbox(svc)}
                          className="accent-[#1E3D2F]"
                        />
                        <span>{svc}</span>
                      </label>
                    );
                  })}
                </div>
                {quoteErrors.services && <p className="text-xs text-red-700 mt-1">{quoteErrors.services}</p>}
              </div>

              {/* Photo Upload & Preferred Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="gd-photo" className="block text-xs font-semibold uppercase tracking-wider text-[#1E3D2F] mb-1.5">
                    Upload a Photo of Your Yard (Optional)
                  </label>
                  <label
                    htmlFor="gd-photo"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#1E3D2F]/35 bg-white text-xs text-[#3A2E25] cursor-pointer hover:bg-[#E6F2E1]/40"
                  >
                    <Upload className="w-4 h-4 text-[#5FA35A] shrink-0" />
                    <span className="truncate">{quotePhotoName || 'Choose yard photo (.jpg, .png)'}</span>
                    <input
                      id="gd-photo"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setQuotePhotoName(e.target.files?.[0]?.name || '')}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#1E3D2F] mb-1.5">
                    Preferred Contact Method
                  </span>
                  <div className="flex items-center gap-2">
                    {(['Text', 'Call', 'Email'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setQuoteContact(method)}
                        className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                          quoteContact === method
                            ? 'bg-[#1E3D2F] text-[#FAF7F0] border-[#1E3D2F]'
                            : 'bg-white text-[#3A2E25] border-[#1E3D2F]/20 hover:bg-[#E6F2E1]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="gd-message" className="block text-xs font-semibold uppercase tracking-wider text-[#1E3D2F] mb-1.5">
                  Address or Yard Notes (Optional)
                </label>
                <textarea
                  id="gd-message"
                  rows={3}
                  value={quoteMessage}
                  onChange={(e) => setQuoteMessage(e.target.value)}
                  placeholder="Tell Brianna about your lot size, leaf buildup, or timeline..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#1E3D2F]/25 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3D2F]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-[#D98E32] hover:bg-[#E2983C] text-[#1E3D2F] font-bold text-base transition-colors"
              >
                Get My Free Quote
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-[#142B21] text-[#E6F2E1]/85 py-12 px-6 lg:px-12 border-t border-[#FAF7F0]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-[#FAF7F0]/10">
          <div>
            <p className="font-serif-display text-xl font-bold text-[#FAF7F0] mb-2">Green Dream Landscapes</p>
            <p className="text-sm text-[#E6F2E1]/75 mb-3">
              Owner-operated by Brianna · Based in Attleboro, Massachusetts.
            </p>
            <a
              href="https://www.instagram.com/greendream.landscapes/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D98E32] hover:underline"
            >
              <Instagram className="w-3.5 h-3.5" />
              @greendream.landscapes (66 posts)
            </a>
          </div>

          <div>
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#FAF7F0] mb-2">Towns Served</p>
            <p className="text-xs leading-relaxed text-[#E6F2E1]/80">
              <strong>Massachusetts:</strong> Attleboro (Hemlock Drive), North Attleboro (South Washington Street),
              Plainville, Seekonk, Rehoboth.
              <br />
              <strong>Rhode Island:</strong> Pawtucket, Lincoln.
            </p>
          </div>

          <div>
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#FAF7F0] mb-2">
              Contact &amp; Hours [CONFIRM WITH BRIANNA]
            </p>
            <p className="text-xs leading-relaxed text-[#E6F2E1]/80">
              Phone / Text: <strong>[CONFIRM PHONE NUMBER]</strong>
              <br />
              Email: <strong>[CONFIRM EMAIL ADDRESS]</strong>
              <br />
              Hours &amp; Credentials: <strong>[CONFIRM HOURS &amp; LICENSED/INSURED STATUS]</strong>
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E6F2E1]/65">
          <span>© {new Date().getFullYear()} Green Dream Landscapes. All rights reserved.</span>
          <span>Website concept by Emmanuel · createwithme.online</span>
        </div>
      </footer>
    </div>
  );
};
