import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  RefreshCw,
  Mail,
  MapPin,
  FileText,
  Sparkles,
} from 'lucide-react';
import { SmartImage } from './SmartImage';
import { useReveal, useHeaderShadow } from './useReveal';
import {
  recommendChapeauPackage,
  advanceLivePlanCard,
  validateChapeauInquiry,
  type ChapeauNeed,
  type ChapeauTimeline,
  type ChapeauTeam,
  type ChapeauPackageId,
  type LivePlanTask,
  type LivePlanColumn,
} from '../utils/conceptLogic';

const ChapeauHatIcon: React.FC<{ className?: string; brimColor?: string }> = ({
  className = 'w-7 h-5',
  brimColor = '#D7263D',
}) => (
  <svg viewBox="0 0 48 32" fill="none" className={className} aria-hidden="true">
    {/* Minimalist line-drawn bowler/fedora hat */}
    <path
      d="M12 22C12 13.5 16.8 8 24 8C31.2 8 36 13.5 36 22"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Crown pinch crease */}
    <path
      d="M18 13.5C20 15 28 15 30 13.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Chapeau Red Ribbon / Brim */}
    <path d="M12 20H36" stroke={brimColor} strokeWidth="2.5" />
    <path
      d="M4 23C11 21 37 21 44 23"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

interface PackageDetail {
  id: ChapeauPackageId;
  name: string;
  tagline: string;
  includes: string[];
  alsoCovers: string[];
  ctaLabel: string;
  isAiLab?: boolean;
}

const PACKAGES: PackageDetail[] = [
  {
    id: 'sprint',
    name: 'Marketing Sprint',
    tagline: 'For one clear piece of work that is delivered on a deadline.',
    includes: [
      'Website or landing page',
      'SEO review',
      'Brand guide',
      'Campaign plan',
      'Messaging & positioning',
      'Sales & marketing collateral',
    ],
    alsoCovers: [
      'Strategy document',
      'Design assets & templates',
      'Lead magnet',
      'Email sequence',
      'Paid ads setup',
      'Social content pack',
    ],
    ctaLabel: 'Scope a sprint',
  },
  {
    id: 'retainer',
    name: 'Growth Retainer',
    tagline: 'Ongoing strategy, marketing and AI support without hiring a full marketing department.',
    includes: [
      'Strategy check-ins',
      'Done-for-you content',
      'SEO & content planning',
      'CRM support',
      'Automations',
      'Reporting & review',
    ],
    alsoCovers: [
      'PPC, Meta, LinkedIn & Reddit ads',
      'ABM & retargeting',
      'Webinars & email',
      'Video editing',
      'LP optimisation',
      'Campaign tracking',
    ],
    ctaLabel: 'Discuss a retainer',
  },
  {
    id: 'ailab',
    name: 'AI Build Lab',
    tagline: 'Tools, toys and automation agents built around how your business actually works.',
    includes: [
      'AI workflows',
      'Voice agents',
      'Chat agents',
      'Internal tools',
      'Product builds',
      'Advanced automations',
    ],
    alsoCovers: [
      'CRM workflows & dashboards',
      'Data capture & prompt systems',
      'Lead qualification',
      'Proposal & document automation',
      'Onboarding & reporting',
      'Support workflows',
    ],
    ctaLabel: 'Explore a build',
    isAiLab: true,
  },
];

const INITIAL_LIVE_PLAN: LivePlanTask[] = [
  {
    id: 'lp-1',
    title: 'Commercial GTM & New Managed Service Offers',
    client: 'Roswell IT',
    owner: 'Will & Gordon',
    column: 'Live',
  },
  {
    id: 'lp-2',
    title: 'CRM Pipeline Automation & Meta Lead Routing',
    client: 'RACAM Security',
    owner: 'Vandan',
    column: 'Live',
  },
  {
    id: 'lp-3',
    title: 'Investor User-Journey & Pre-Launch PR Sprint',
    client: 'Openbook Analytics',
    owner: 'Gordon & Sen',
    column: 'Next',
  },
  {
    id: 'lp-4',
    title: 'AI Lead Qualification & Proposal Agent Build',
    client: 'AI Build Lab Client',
    owner: 'Vandan',
    column: 'Waiting',
  },
  {
    id: 'lp-5',
    title: 'Updated Attribution & Paid Social Budget Shift',
    client: 'Growth Retainer',
    owner: 'Sen',
    column: 'Changed',
  },
  {
    id: 'lp-6',
    title: 'Sign-off on Phase-One Contract Deliverables',
    client: 'New Sprint Scope',
    owner: 'Will Sinclair',
    column: 'Decision needed',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Start with the problem.',
    summary: 'We understand what is actually blocking commercial growth first — we do not open with a stock pitch.',
    detail:
      'Whether it is pipeline velocity, unclear market positioning, or disconnected manual operations, we diagnose the real bottleneck before suggesting deliverables.',
  },
  {
    number: '02',
    title: 'Check the fit.',
    summary: 'A real problem, a clear owner, and willingness to act.',
    detail:
      'If the timing is wrong or we are not the right collective for the job, we will tell you clearly upfront rather than sell you a retainer you do not need.',
  },
  {
    number: '03',
    title: 'Prescribe the cure.',
    summary: 'Marketing Sprint, Growth Retainer, or AI Build Lab.',
    detail:
      'We match the engagement structure to your commercial reality — a deadline-driven sprint, ongoing fractional growth leadership, or a custom AI system.',
  },
  {
    number: '04',
    title: 'Agree the contract.',
    summary: 'No 10-page proposals. Clear deliverables, people and phase-one goal.',
    detail:
      'Followed immediately by Full Discovery with a dedicated account manager ("No proper discovery, no deployment"), The Strategy Document, and The Live Plan.',
  },
];

const TEAM_MEMBERS = [
  {
    name: 'Will Sinclair',
    role: 'Commercial Direction and Enablement',
    titleNote: 'Founder, The Chapeau Collective',
    image:
      'https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Fteam-will-sinclair.png&w=1200&q=75',
    bio: 'Drives commercial direction and keeps every piece of work tied to revenue results. Part of the Sales Geek franchise, Sales Director for multiple growing businesses, and Trustee at Launch It (a non-profit supporting young entrepreneurs).',
    brings: 'Commercial thinking · Behavioural insight · Enablement · Process design · Mentoring · Growth leadership',
  },
  {
    name: 'Gordon Ross',
    role: 'Marketing and Strategy',
    titleNote: 'Senior Marketing Strategist',
    image:
      'https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Fteam-gordon-ross.png&w=1200&q=75',
    bio: 'Senior marketing leadership across SaaS, IT, financial services, EV, consultancy, insurance and commercial sponsorship.',
    brings: 'Positioning · Campaigns · Customer acquisition · Brand · Content',
  },
  {
    name: 'Vandan Mandloi',
    role: 'AI and Digital Operations',
    titleNote: '“AI must be practical, not theatre.”',
    image:
      'https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Fteam-vandan-mandloi.png&w=1200&q=75',
    bio: 'Builds systems, workflows and AI-led tools that teams actually use every day: automation, voice and chat agents, campaign infrastructure, and internal tools.',
    brings: 'AI workflows · Agents · Automations · Campaign infrastructure · Internal tools',
  },
  {
    name: 'Sen Hatharasinghe',
    role: 'Operations, Analysis and Project Management',
    titleNote: 'Delivery & Commercial Analysis',
    image:
      'https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Fteam-sen-hatharasinghe.png&w=1200&q=75',
    bio: 'Keeps the Live Plan moving with structure, business analysis, disciplined project management, and transparent reporting.',
    brings: 'Structure · Planning · Business analysis · Delivery support · Reporting',
  },
];

const CAPABILITY_CLOUDS: {
  category: string;
  items: { name: string; packageId: ChapeauPackageId }[];
}[] = [
  {
    category: 'Growth',
    items: [
      { name: 'Demand generation', packageId: 'retainer' },
      { name: 'Revenue strategy', packageId: 'retainer' },
      { name: 'Pipeline acceleration', packageId: 'retainer' },
      { name: 'ABM', packageId: 'retainer' },
      { name: 'Growth engineering', packageId: 'ailab' },
      { name: 'Brand growth', packageId: 'sprint' },
      { name: 'Campaign strategy', packageId: 'sprint' },
      { name: 'Lifecycle & retention', packageId: 'retainer' },
      { name: 'Attribution', packageId: 'retainer' },
    ],
  },
  {
    category: 'Marketing',
    items: [
      { name: 'Websites & landing pages', packageId: 'sprint' },
      { name: 'SEO', packageId: 'retainer' },
      { name: 'AI SEO', packageId: 'retainer' },
      { name: 'Brand & positioning', packageId: 'sprint' },
      { name: 'Social content', packageId: 'retainer' },
      { name: 'Paid ads', packageId: 'sprint' },
      { name: 'Paid social', packageId: 'retainer' },
      { name: 'Performance marketing', packageId: 'retainer' },
      { name: 'Creative campaigns', packageId: 'sprint' },
      { name: 'Lead magnets', packageId: 'sprint' },
      { name: 'Email campaigns', packageId: 'sprint' },
    ],
  },
  {
    category: 'AI & Systems',
    items: [
      { name: 'AI agents', packageId: 'ailab' },
      { name: 'Voice agents', packageId: 'ailab' },
      { name: 'Agentic workflows', packageId: 'ailab' },
      { name: 'Automations', packageId: 'ailab' },
      { name: 'CRM setup', packageId: 'retainer' },
      { name: 'Marketing automation', packageId: 'retainer' },
      { name: 'Content automation', packageId: 'ailab' },
      { name: 'AI analytics', packageId: 'ailab' },
      { name: 'Dashboards', packageId: 'ailab' },
      { name: 'Data pipelines', packageId: 'ailab' },
      { name: 'Lead infrastructure', packageId: 'ailab' },
      { name: 'Product builds', packageId: 'ailab' },
    ],
  },
];

export const ChapeauConcept: React.FC = () => {
  // 3-Question Package Finder State
  const [need, setNeed] = useState<ChapeauNeed>('ongoing');
  const [timeline, setTimeline] = useState<ChapeauTimeline>('ongoing');
  const [team, setTeam] = useState<ChapeauTeam>('no');
  const recommendation = recommendChapeauPackage({ need, timeline, team });

  // Active Process Step
  const [activeStep, setActiveStep] = useState<string>('01');

  // Interactive Live Plan Board State
  const [livePlanTasks, setLivePlanTasks] = useState<LivePlanTask[]>(INITIAL_LIVE_PLAN);

  // Active Capability Package Filter
  const [highlightedPackage, setHighlightedPackage] = useState<ChapeauPackageId | 'all'>('all');

  // Contact Form State
  const [formName, setFormName] = useState('');
  const [formBusiness, setFormBusiness] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formWebsite, setFormWebsite] = useState('');
  const [formTopic, setFormTopic] = useState('');
  const [formOption, setFormOption] = useState('Growth Retainer');
  const [formContactMethod, setFormContactMethod] = useState('Email');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSelectPackageCta = (pkgName: string) => {
    setFormOption(pkgName);
    setFormSubmitted(false);
    const el = document.getElementById('chapeau-contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAdvanceCard = (taskId: string) => {
    setLivePlanTasks((prev) => advanceLivePlanCard(prev, taskId));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateChapeauInquiry({
      name: formName,
      business: formBusiness,
      email: formEmail,
      website: formWebsite,
      topic: formTopic,
      closestOption: formOption,
      preferredContact: formContactMethod,
    });
    setFormErrors(validation.errors);
    if (validation.valid) {
      setFormSubmitted(true);
    }
  };

  const columns: LivePlanColumn[] = ['Live', 'Next', 'Waiting', 'Changed', 'Decision needed'];

  useReveal([], 'main section:not(:first-of-type) h2, main section:not(:first-of-type) article, main section:not(:first-of-type) figure, section ~ section h2, section ~ section article, section ~ section figure');
  useHeaderShadow('ch-header');

  return (
    <div
      id="chapeau-top"
      className="min-h-screen bg-[#0E0F12] text-[#F4F1EA] font-body selection:bg-[#D7263D] selection:text-white"
    >
      {/* 1. HEADER — Strict 3-Zone Top Bar Contract */}
      <header id="ch-header" className="site-header sticky top-0 z-40 flex items-center justify-between gap-8 px-6 lg:px-12 py-4 bg-[#0E0F12] border-b border-[#F4F1EA]/10">
        <a
          href="#chapeau-top"
          className="font-serif-display text-2xl font-bold tracking-tight text-[#F4F1EA] whitespace-nowrap shrink-0"
        >
          Chapeau
        </a>

        <nav
          aria-label="Chapeau Collective Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#F4F1EA]/80"
        >
          <a
            href="#chapeau-process"
            className="hover:text-[#F4F1EA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            How We Work
          </a>
          <a
            href="#chapeau-collective"
            className="hover:text-[#F4F1EA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            The Collective
          </a>
          <a
            href="#chapeau-work"
            className="hover:text-[#F4F1EA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Work
          </a>
          <a
            href="#chapeau-insights"
            className="hover:text-[#F4F1EA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Insights
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#chapeau-contact"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D7263D] hover:bg-[#B81E32] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Let’s talk
          </a>
        </div>
      </header>

      {/* 2. HERO */}
      <section className="relative overflow-hidden py-20 lg:py-28 px-6 lg:px-12 border-b border-[#F4F1EA]/10">
        {/* Background Video at 25% opacity under Ink overlay */}
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40 hero-zoom"
        >
          <source src="https://www.chapeaucollective.com/media/hero-backdrop.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0F12]/55 via-[#0E0F12]/75 to-[#0E0F12]"
        />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 text-xs font-mono-code tracking-wider uppercase text-[#F4F1EA]/75 mb-5">
                <ChapeauHatIcon className="w-7 h-5 text-[#F4F1EA] animate-hat-tip" />
                <span>CHAPEAU [sha-POH] · noun · a tip of the hat</span>
              </div>

              <h1
                className="hero-in font-serif-display text-4xl sm:text-6xl lg:text-[64px] font-bold leading-[1.06] tracking-tight text-[#F4F1EA] mb-6"
                style={{ textWrap: 'balance' }}
              >
                For businesses that need more than{' '}
                <em className="italic font-normal text-[#F4F1EA] underline decoration-[#D7263D] decoration-2 underline-offset-8">
                  advice
                </em>
                .
              </h1>

              <p className="hero-in text-lg sm:text-xl text-[#F4F1EA]/85 leading-relaxed max-w-2xl mb-10" style={{ animationDelay: '120ms' }}>
                Senior marketing, commercial direction and practical AI, in one joined-up collective, for growing
                businesses that have already taken the risk.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#chapeau-contact"
                  className="px-7 py-3.5 text-base font-semibold text-white bg-[#D7263D] hover:bg-[#B81E32] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Let’s talk
                </a>
                <a
                  href="#chapeau-finder"
                  className="px-7 py-3.5 text-base font-semibold text-[#F4F1EA] border border-[#F4F1EA]/25 hover:bg-[#F4F1EA]/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Find your starting point ↓
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-[#F4F1EA]/70">
                <span>Senior direction</span>
                <span aria-hidden="true">·</span>
                <span>Practical delivery</span>
                <span aria-hidden="true">·</span>
                <span>One joined-up view of growth</span>
                <span aria-hidden="true">·</span>
                <span>Glasgow, G3 8AT</span>
              </div>
            </div>

            {/* Right Column Editorial Manifesto Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-[#16181D] border border-[#F4F1EA]/15 p-7">
                <p className="font-mono-code text-xs uppercase tracking-wider text-[#D7263D] mb-3">
                  The Chapeau Principle
                </p>
                <p className="font-serif-display text-2xl text-[#F4F1EA] leading-snug mb-4">
                  “We start with the problem, not the pitch. No proper discovery, no deployment.”
                </p>
                <p className="text-sm text-[#F4F1EA]/75 leading-relaxed mb-6">
                  Clear direction comes before deployment. Visible progress, properly managed by senior operators close
                  to delivery.
                </p>
                <div className="pt-4 border-t border-[#F4F1EA]/10 flex items-center justify-between text-xs font-mono-code text-[#F4F1EA]/70">
                  <span>EST. 2024 · GLASGOW</span>
                  <span>4 SENIOR SPECIALISTS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trusted By Strip */}
          <div className="mt-16 pt-8 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-6">
            <span className="text-xs font-mono-code uppercase tracking-wider text-[#5B6270]">
              Trusted by growing Scottish &amp; UK businesses
            </span>
            <div className="flex flex-wrap items-center gap-8 text-sm font-serif-display tracking-wide text-[#F4F1EA]/80">
              <span>Roswell IT (East Kilbride)</span>
              <span aria-hidden="true" className="text-[#5B6270]">·</span>
              <span>RACAM Security (Hillington)</span>
              <span aria-hidden="true" className="text-[#5B6270]">·</span>
              <span>Openbook Analytics (Young Scottish Edge 2026 Winner)</span>
              <span aria-hidden="true" className="text-[#5B6270]">·</span>
              <span>Nexus</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE IDEA ("HATS OFF") ON BONE BACKGROUND */}
      <section className="bg-[#F4F1EA] text-[#0E0F12] py-16 lg:py-24 px-6 lg:px-12 border-b border-[#0E0F12]/10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0E0F12] text-[#F4F1EA] mb-6">
            <ChapeauHatIcon className="w-10 h-7 animate-hat-tip" />
          </div>
          <p className="text-xs font-mono-code uppercase tracking-widest text-[#D7263D] mb-4">
            Why We Are Called Chapeau
          </p>
          <blockquote
            className="font-serif-display text-2xl sm:text-4xl lg:text-[42px] font-bold leading-[1.2] text-[#0E0F12] mb-6"
            style={{ textWrap: 'balance' }}
          >
            “Chapeau is a tip of the hat to the people who have already taken the risk. You built the business. We
            bring the senior direction, marketing and systems to <em className="italic font-normal">grow</em> it.”
          </blockquote>
          <p className="text-base text-[#5B6270] max-w-2xl mx-auto">
            No junior account handlers learning on your budget. No 10-page pitch theatre. Just four senior operators
            working across direction, marketing, AI systems, and delivery.
          </p>
        </div>
      </section>

      {/* 4. INTERACTIVE PACKAGE FINDER (THE WOW INTERACTION) */}
      <section id="chapeau-finder" className="bg-[#F4F1EA] text-[#0E0F12] py-16 lg:py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#D7263D] mb-2">
              Interactive Starting-Point Diagnostic
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#0E0F12] mb-4">
              Pick your <em className="italic font-normal">starting point</em>.
            </h2>
            <p className="text-base text-[#5B6270]">
              Answer three quick questions to see which of our three models fits your current stage—and explore
              everything each engagement covers.
            </p>
          </div>

          {/* 3-Question Selector Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 p-6 rounded-2xl bg-white border border-[#0E0F12]/10">
            {/* Q1 */}
            <div>
              <p className="text-xs font-mono-code uppercase text-[#5B6270] mb-2.5">01. What do you need?</p>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'project' as ChapeauNeed, label: 'One clear project' },
                  { id: 'ongoing' as ChapeauNeed, label: 'Ongoing growth support' },
                  { id: 'automation' as ChapeauNeed, label: 'A tool or automation built' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setNeed(opt.id)}
                    className={`px-4 py-2.5 rounded-lg text-left text-sm font-medium transition-colors flex items-center justify-between ${
                      need === opt.id
                        ? 'bg-[#0E0F12] text-[#F4F1EA]'
                        : 'bg-[#F4F1EA]/70 text-[#0E0F12] hover:bg-[#F4F1EA]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {need === opt.id && <Check className="w-4 h-4 text-[#D7263D] shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2 */}
            <div>
              <p className="text-xs font-mono-code uppercase text-[#5B6270] mb-2.5">02. When?</p>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'weeks' as ChapeauTimeline, label: 'Deadline in weeks' },
                  { id: 'ongoing' as ChapeauTimeline, label: 'Ongoing partnership' },
                  { id: 'unsure' as ChapeauTimeline, label: 'Not sure yet' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTimeline(opt.id)}
                    className={`px-4 py-2.5 rounded-lg text-left text-sm font-medium transition-colors flex items-center justify-between ${
                      timeline === opt.id
                        ? 'bg-[#0E0F12] text-[#F4F1EA]'
                        : 'bg-[#F4F1EA]/70 text-[#0E0F12] hover:bg-[#F4F1EA]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {timeline === opt.id && <Check className="w-4 h-4 text-[#D7263D] shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3 */}
            <div>
              <p className="text-xs font-mono-code uppercase text-[#5B6270] mb-2.5">
                03. Do you have a marketing team?
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'no' as ChapeauTeam, label: 'No in-house team' },
                  { id: 'partly' as ChapeauTeam, label: 'Partly / stretched thin' },
                  { id: 'yes' as ChapeauTeam, label: 'Yes, need senior direction or AI' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTeam(opt.id)}
                    className={`px-4 py-2.5 rounded-lg text-left text-sm font-medium transition-colors flex items-center justify-between ${
                      team === opt.id
                        ? 'bg-[#0E0F12] text-[#F4F1EA]'
                        : 'bg-[#F4F1EA]/70 text-[#0E0F12] hover:bg-[#F4F1EA]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {team === opt.id && <Check className="w-4 h-4 text-[#D7263D] shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendation Banner */}
          <div
            role="status"
            className="rounded-2xl bg-[#0E0F12] text-[#F4F1EA] p-6 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div>
              <p className="text-xs font-mono-code uppercase tracking-wider text-[#D7263D] mb-1">
                Recommended Starting Point
              </p>
              <h3 className="font-serif-display text-2xl font-bold text-[#F4F1EA] mb-1">{recommendation.title}</h3>
              <p className="text-sm text-[#F4F1EA]/80">{recommendation.rationale}</p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPackageCta(recommendation.title)}
              className="px-6 py-3 rounded-lg bg-[#D7263D] hover:bg-[#B81E32] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {recommendation.ctaLabel} →
            </button>
          </div>

          {/* Three Package Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PACKAGES.map((pkg) => {
              const isRec = recommendation.packageId === pkg.id;
              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-7 flex flex-col justify-between transition-all border ${
                    pkg.isAiLab
                      ? 'bg-[#0E0F12] text-[#F4F1EA] border-[#3DDC97]/50'
                      : isRec
                        ? 'bg-white text-[#0E0F12] border-[#D7263D] ring-2 ring-[#D7263D]/20'
                        : 'bg-white text-[#0E0F12] border-[#0E0F12]/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono-code mb-3">
                      <span className={pkg.isAiLab ? 'text-[#3DDC97]' : 'text-[#D7263D]'}>
                        {isRec ? 'RECOMMENDED FOR YOU' : pkg.isAiLab ? 'PRACTICAL AI SYSTEMS' : 'CHAPEAU ENGAGEMENT'}
                      </span>
                      {pkg.isAiLab && <span className="text-[#3DDC97]">LIVE SYSTEMS</span>}
                    </div>

                    <h3 className="font-serif-display text-2xl font-bold mb-2">{pkg.name}</h3>
                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        pkg.isAiLab ? 'text-[#F4F1EA]/80' : 'text-[#5B6270]'
                      }`}
                    >
                      {pkg.tagline}
                    </p>

                    <div className="mb-5">
                      <p
                        className={`text-xs font-mono-code uppercase mb-2.5 ${
                          pkg.isAiLab ? 'text-[#3DDC97]' : 'text-[#0E0F12]'
                        }`}
                      >
                        Core Deliverables Included:
                      </p>
                      <ul className="space-y-1.5 text-sm">
                        {pkg.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                pkg.isAiLab ? 'text-[#3DDC97]' : 'text-[#D7263D]'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`pt-4 border-t mb-6 ${
                        pkg.isAiLab ? 'border-[#F4F1EA]/15' : 'border-[#0E0F12]/10'
                      }`}
                    >
                      <p
                        className={`text-xs font-mono-code uppercase mb-1.5 ${
                          pkg.isAiLab ? 'text-[#F4F1EA]/65' : 'text-[#5B6270]'
                        }`}
                      >
                        Also covers:
                      </p>
                      <p
                        className={`text-xs leading-relaxed ${
                          pkg.isAiLab ? 'text-[#F4F1EA]/80' : 'text-[#5B6270]'
                        }`}
                      >
                        {pkg.alsoCovers.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPackageCta(pkg.name)}
                    className={`w-full py-3.5 px-5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      pkg.isAiLab
                        ? 'bg-[#3DDC97] text-[#0E0F12] hover:bg-[#32C585]'
                        : isRec
                          ? 'bg-[#D7263D] text-white hover:bg-[#B81E32]'
                          : 'bg-[#0E0F12] text-[#F4F1EA] hover:bg-[#23262E]'
                    }`}
                  >
                    {pkg.ctaLabel} →
                  </button>
                </div>
              );
            })}
          </div>

          <p className="text-center text-sm text-[#5B6270] mt-8">
            Not sure? Neither were our best clients.{' '}
            <a href="#chapeau-contact" className="text-[#D7263D] font-semibold hover:underline">
              Let’s talk.
            </a>
          </p>
        </div>
      </section>

      {/* 5. CASE STUDIES ("CUSTOMER OUTCOMES") */}
      <section id="chapeau-work" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#0E0F12] text-[#F4F1EA] border-t border-[#F4F1EA]/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#D7263D] mb-2">
              Customer Outcomes · Real Scottish Businesses
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#F4F1EA] mb-4">
              Senior judgement close to <em className="italic font-normal">delivery</em>.
            </h2>
            <p className="text-base text-[#F4F1EA]/75">
              Three real partnerships across managed IT, commercial security, and financial analytics.
            </p>
          </div>

          <div className="space-y-12">
            {/* Case Study 1: Roswell IT */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl bg-[#15171C] border border-[#F4F1EA]/12 p-6 lg:p-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col">
                <SmartImage
                  src="https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Froswell-case.jpeg&w=1200&q=75"
                  alt="Roswell IT team in East Kilbride"
                  fallbackTitle="Roswell IT — East Kilbride Managed IT Provider"
                  fallbackSubtitle="30 Years in Business · Case Study"
                  fallbackTheme="chapeau"
                  className="w-full h-64 lg:h-full rounded-xl object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-[#D7263D] mb-3">
                    <span>01. ROSWELL IT (EAST KILBRIDE)</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#F4F1EA]/70">30 YEARS IN BUSINESS</span>
                  </div>

                  <h3 className="font-serif-display text-3xl font-bold text-[#F4F1EA] mb-3">
                    “Making IT less alien.”
                  </h3>

                  <p className="text-xs text-[#F4F1EA]/65 mb-5">
                    GTM Strategy · Web &amp; SEO · AI Service Development · New Offers · Hiring Support · Campaigns
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#F4F1EA]/85 mb-6">
                    <div className="rounded-xl bg-[#0E0F12] p-4 border border-[#F4F1EA]/10">
                      <span className="font-mono-code text-xs text-[#5B6270] block mb-1">THE CHALLENGE</span>
                      An established 30-year East Kilbride managed IT provider needed clearer commercial differentiation
                      and modern AI-enabled service offers without losing its trusted human voice.
                    </div>
                    <div className="rounded-xl bg-[#0E0F12] p-4 border border-[#F4F1EA]/10">
                      <span className="font-mono-code text-xs text-[#D7263D] block mb-1">WHAT WE DID</span>
                      Clarified GTM positioning, rebuilt web &amp; SEO foundation, developed practical AI service packages,
                      and supported campaign execution and hiring.
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#F4F1EA]/10 flex items-center gap-4">
                  <SmartImage
                    src="https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Ftestimonial-jim-craig.png&w=1200&q=75"
                    alt="Jim Craig, Founder & MD of Roswell IT"
                    fallbackTitle="JC"
                    className="w-12 h-12 rounded-full object-cover shrink-0 border border-[#F4F1EA]/20"
                  />
                  <div>
                    <p className="text-sm italic text-[#F4F1EA]/90">
                      “Chapeau made our strengths easier to see, set clear commercial direction and now helps us execute
                      it every week.”
                    </p>
                    <p className="text-xs text-[#F4F1EA]/65 mt-1">
                      <strong>Jim Craig</strong> · Founder &amp; Managing Director, Roswell IT
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Study 2: RACAM */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl bg-[#15171C] border border-[#F4F1EA]/12 p-6 lg:p-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between order-2 lg:order-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-[#D7263D] mb-3">
                    <span>02. RACAM (HILLINGTON)</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#F4F1EA]/70">COMMERCIAL CCTV &amp; SECURITY INSTALLER</span>
                  </div>

                  <h3 className="font-serif-display text-3xl font-bold text-[#F4F1EA] mb-3">
                    “Opening the door to commercial growth.”
                  </h3>

                  <p className="text-xs text-[#F4F1EA]/65 mb-5">
                    Digital Marketing · CRM Setup · Automation · Meta Ads · Social Content · Campaigns
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#F4F1EA]/85 mb-6">
                    <div className="rounded-xl bg-[#0E0F12] p-4 border border-[#F4F1EA]/10">
                      <span className="font-mono-code text-xs text-[#5B6270] block mb-1">THE CHALLENGE</span>
                      Strong technical reputation on commercial security installations, but lacked a joined-up CRM,
                      automated follow-up pipeline, and consistent digital demand engine.
                    </div>
                    <div className="rounded-xl bg-[#0E0F12] p-4 border border-[#F4F1EA]/10">
                      <span className="font-mono-code text-xs text-[#D7263D] block mb-1">WHAT WE DID</span>
                      Implemented end-to-end CRM workflows and automation alongside targeted Meta campaigns and commercial
                      content across Glasgow and Edinburgh.
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#F4F1EA]/10 flex items-center gap-4">
                  <SmartImage
                    src="https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Ftestimonial-calum-maguire.png&w=1200&q=75"
                    alt="Calum Maguire, Director at RACAM"
                    fallbackTitle="CM"
                    className="w-12 h-12 rounded-full object-cover shrink-0 border border-[#F4F1EA]/20"
                  />
                  <div>
                    <p className="text-sm italic text-[#F4F1EA]/90">
                      “They live our success and challenges as if they were part of the team.”
                    </p>
                    <p className="text-xs text-[#F4F1EA]/65 mt-1">
                      <strong>Calum Maguire</strong> · Director, RACAM
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col order-1 lg:order-2">
                <SmartImage
                  src="https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Fracam-case.jpeg&w=1200&q=75"
                  alt="Branded RACAM commercial security vehicle"
                  fallbackTitle="RACAM Commercial Security Fleet"
                  fallbackSubtitle="Hillington · Glasgow & Edinburgh"
                  fallbackTheme="chapeau"
                  className="w-full h-64 lg:h-full rounded-xl object-cover"
                />
              </div>
            </div>

            {/* Case Study 3: Openbook Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl bg-[#15171C] border border-[#F4F1EA]/12 p-6 lg:p-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col">
                <SmartImage
                  src="https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Fopenbook-case.png&w=1200&q=75"
                  alt="Openbook Analytics stock analytics platform"
                  fallbackTitle="Openbook Analytics Platform"
                  fallbackSubtitle="Young Scottish Edge 2026 Winner"
                  fallbackTheme="chapeau"
                  className="w-full h-64 lg:h-full rounded-xl object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-[#D7263D] mb-3">
                    <span>03. OPENBOOK ANALYTICS</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#F4F1EA]">YOUNG SCOTTISH EDGE 2026 WINNER</span>
                  </div>

                  <h3 className="font-serif-display text-3xl font-bold text-[#F4F1EA] mb-3">
                    “Helping investors read the market.”
                  </h3>

                  <p className="text-xs text-[#F4F1EA]/65 mb-5">
                    User Acquisition · PR · GTM · Automation · Campaign Planning · SEO &amp; Brand · Pre-Launch User-Journey
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#F4F1EA]/85 mb-6">
                    <div className="rounded-xl bg-[#0E0F12] p-4 border border-[#F4F1EA]/10">
                      <span className="font-mono-code text-xs text-[#5B6270] block mb-1">THE CHALLENGE</span>
                      A high-potential stock analytics startup preparing for launch needed investor-grade brand
                      positioning, frictionless onboarding journeys, and early user acquisition traction.
                    </div>
                    <div className="rounded-xl bg-[#0E0F12] p-4 border border-[#F4F1EA]/10">
                      <span className="font-mono-code text-xs text-[#D7263D] block mb-1">WHAT WE DID</span>
                      Designed the user journey before launch, built automated acquisition &amp; PR engines, and helped
                      position the platform through its Young Scottish Edge 2026 win.
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#F4F1EA]/10 flex items-center gap-4">
                  <SmartImage
                    src="https://www.chapeaucollective.com/_next/image?url=%2Fmedia%2Ftestimonial-andrew-menzies.png&w=1200&q=75"
                    alt="Andrew Menzies, Co-Founder of Openbook Analytics"
                    fallbackTitle="AM"
                    className="w-12 h-12 rounded-full object-cover shrink-0 border border-[#F4F1EA]/20"
                  />
                  <div>
                    <p className="text-sm italic text-[#F4F1EA]/90">
                      “Having senior commercial, marketing and technical operators in our corner before launch gave us
                      clarity and momentum when it mattered most.”
                    </p>
                    <p className="text-xs text-[#F4F1EA]/65 mt-1">
                      <strong>Andrew Menzies</strong> · Co-Founder, Openbook Analytics
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW WE WORK (PROCESS STEPPER + ANIMATED "THE LIVE PLAN" BOARD) */}
      <section id="chapeau-process" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#F4F1EA] text-[#0E0F12]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#D7263D] mb-2">
              Before &amp; Inside the Work
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#0E0F12] mb-4">
              We start with the problem, <em className="italic font-normal">not the pitch</em>.
            </h2>
            <p className="text-base text-[#5B6270]">
              Click any step below to inspect how we qualify fit, scope phase one, and run delivery through The Live
              Plan.
            </p>
          </div>

          {/* Horizontal Numbered Stepper 01 - 04 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
            {PROCESS_STEPS.map((step) => {
              const isSelected = activeStep === step.number;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(step.number)}
                  className={`text-left rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#0E0F12] text-[#F4F1EA] border-[#0E0F12]'
                      : 'bg-white text-[#0E0F12] border-[#0E0F12]/10 hover:border-[#0E0F12]/30'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono-code text-sm font-semibold block mb-3 ${
                        isSelected ? 'text-[#D7263D]' : 'text-[#5B6270]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <h3 className="font-serif-display text-xl font-bold mb-2">{step.title}</h3>
                    <p className={`text-xs leading-relaxed ${isSelected ? 'text-[#F4F1EA]/85' : 'text-[#5B6270]'}`}>
                      {step.summary}
                    </p>
                  </div>
                  {isSelected && (
                    <p className="text-xs text-[#F4F1EA]/70 mt-4 pt-4 border-t border-[#F4F1EA]/15 leading-relaxed">
                      {step.detail}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Inside the Work: The Live Plan Interactive Kanban Board */}
          <div className="rounded-2xl bg-[#0E0F12] text-[#F4F1EA] p-6 lg:p-10 border border-[#0E0F12]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#F4F1EA]/15">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-code text-[#D7263D] uppercase mb-1">
                  <span>Inside the Work · Full Discovery → The Strategy Document → The Live Plan</span>
                </div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                  Visibility without the chase.
                </h3>
                <p className="text-sm text-[#F4F1EA]/75 mt-1">
                  You never have to chase an account manager to ask what is live, next, waiting, changed, or needs a
                  decision. Click any card below to advance it across The Live Plan:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {columns.map((col) => {
                const colTasks = livePlanTasks.filter((t) => t.column === col);
                return (
                  <div
                    key={col}
                    className="rounded-xl bg-[#16181E] border border-[#F4F1EA]/10 p-4 flex flex-col justify-between min-h-[210px]"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono-code pb-3 mb-3 border-b border-[#F4F1EA]/10">
                        <span className={col === 'Live' ? 'text-[#3DDC97] font-semibold' : 'text-[#F4F1EA]/80'}>
                          {col.toUpperCase()}
                        </span>
                        <span className="text-[#5B6270] tabular-nums">{colTasks.length}</span>
                      </div>

                      <div className="space-y-3">
                        {colTasks.map((task) => (
                          <div
                            key={task.id}
                            className="rounded-lg bg-[#0E0F12] border border-[#F4F1EA]/15 p-3.5 text-left"
                          >
                            <div className="text-[11px] font-mono-code text-[#F4F1EA]/60 mb-1">
                              {task.client} · {task.owner}
                            </div>
                            <p className="text-xs font-medium text-[#F4F1EA] leading-snug mb-3">{task.title}</p>
                            <button
                              type="button"
                              onClick={() => handleAdvanceCard(task.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[#D7263D] hover:underline"
                            >
                              Move to next column →
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE COLLECTIVE (TEAM) & 8. CAPABILITIES */}
      <section id="chapeau-collective" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#0E0F12] text-[#F4F1EA]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#D7263D] mb-2">
              The Collective · Senior Operators
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold text-[#F4F1EA] mb-4">
              A Collective in the room when growth needs <em className="italic font-normal">more than one skill</em>.
            </h2>
            <p className="text-base text-[#F4F1EA]/75">
              One team, brought into the work early. Direction · Marketing · AI &amp; systems · Delivery.
            </p>
          </div>

          {/* 4 Portrait Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="group rounded-2xl bg-[#15171C] border border-[#F4F1EA]/12 overflow-hidden flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono-code text-[#F4F1EA]/60">{member.titleNote}</span>
                    <span className="transition-transform duration-200 group-hover:-rotate-12 group-hover:-translate-y-1">
                      <ChapeauHatIcon className="w-6 h-4 text-[#F4F1EA]" />
                    </span>
                  </div>

                  <div className="relative h-56 w-full rounded-xl overflow-hidden mb-5 bg-[#0E0F12]">
                    <SmartImage
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fallbackTitle={member.name}
                      fallbackSubtitle={member.role}
                      fallbackTheme="chapeau"
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>

                  <h3 className="font-serif-display text-2xl font-bold text-[#F4F1EA] mb-1">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#D7263D] mb-3">{member.role}</p>
                  <p className="text-xs text-[#F4F1EA]/75 leading-relaxed mb-4">{member.bio}</p>
                </div>

                <div className="pt-4 border-t border-[#F4F1EA]/10">
                  <span className="block text-[11px] font-mono-code uppercase text-[#5B6270] mb-1">Brings:</span>
                  <p className="text-xs text-[#F4F1EA]/85 leading-relaxed">{member.brings}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 8. WHAT WE CAN DO (CAPABILITIES INTERACTIVE FILTER) */}
          <div className="pt-14 border-t border-[#F4F1EA]/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-mono-code uppercase tracking-wider text-[#D7263D] mb-2">
                  Capabilities Matrix
                </p>
                <h3 className="font-serif-display text-3xl font-bold text-[#F4F1EA]">
                  What we can do across Growth, Marketing &amp; AI
                </h3>
                <p className="text-sm text-[#F4F1EA]/75 mt-1">
                  Filter by engagement model to see where each capability typically lives:
                </p>
              </div>

              <div
                role="group"
                aria-label="Highlight capabilities by package"
                className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#15171C] rounded-xl border border-[#F4F1EA]/15"
              >
                {[
                  { id: 'all' as const, label: 'All Capabilities' },
                  { id: 'sprint' as const, label: 'Marketing Sprint' },
                  { id: 'retainer' as const, label: 'Growth Retainer' },
                  { id: 'ailab' as const, label: 'AI Build Lab' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setHighlightedPackage(tab.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      highlightedPackage === tab.id
                        ? tab.id === 'ailab'
                          ? 'bg-[#3DDC97] text-[#0E0F12]'
                          : 'bg-[#D7263D] text-white'
                        : 'text-[#F4F1EA]/75 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CAPABILITY_CLOUDS.map((cloud) => (
                <div
                  key={cloud.category}
                  className="rounded-2xl bg-[#15171C] border border-[#F4F1EA]/12 p-6"
                >
                  <h4 className="font-serif-display text-xl font-bold text-[#F4F1EA] pb-3 mb-4 border-b border-[#F4F1EA]/10">
                    {cloud.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cloud.items.map((item) => {
                      const active =
                        highlightedPackage === 'all' || highlightedPackage === item.packageId;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setHighlightedPackage(item.packageId)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all text-left ${
                            active
                              ? item.packageId === 'ailab' && highlightedPackage === 'ailab'
                                ? 'bg-[#3DDC97]/20 text-[#3DDC97] border border-[#3DDC97]/50'
                                : 'bg-[#0E0F12] text-[#F4F1EA] border border-[#F4F1EA]/20 hover:border-[#D7263D]'
                              : 'bg-[#0E0F12]/40 text-[#F4F1EA]/30 border border-transparent'
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. INSIGHTS */}
      <section id="chapeau-insights" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#F4F1EA] text-[#0E0F12]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono-code uppercase tracking-wider text-[#D7263D] mb-2">
                Field Notes &amp; Commercial Research
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#0E0F12]">
                Notes from the work, <em className="italic font-normal">not the theory</em>.
              </h2>
            </div>
            <span className="text-xs font-mono-code text-[#5B6270]">
              [SEO AUDIT FLAG FOR WILL: Fix Insights canonical tag from chapeau.co → chapeaucollective.com]
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1 Live Featured Article */}
            <div className="rounded-2xl bg-white border border-[#0E0F12]/15 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-code text-[#D7263D] mb-3">
                  <span>Security &amp; Compliance</span>
                  <span aria-hidden="true">·</span>
                  <span>4 Sept 2026</span>
                  <span aria-hidden="true">·</span>
                  <span>10 min read</span>
                </div>
                <h3 className="font-serif-display text-2xl font-bold text-[#0E0F12] mb-3">
                  Commercial CCTV Providers in Glasgow and Edinburgh
                </h3>
                <p className="text-sm text-[#5B6270] leading-relaxed mb-6">
                  An independent commercial breakdown of specification standards, compliance, monitoring and service
                  delivery across central Scotland’s security installation market.
                </p>
              </div>
              <a
                href="https://www.chapeaucollective.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E0F12] hover:text-[#D7263D] transition-colors"
              >
                Read article on chapeaucollective.com <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* 2 Ghost Cards ("Coming soon" — zero invented titles) */}
            {[1, 2].map((slot) => (
              <div
                key={slot}
                className="rounded-2xl bg-[#EAE5DC] border border-dashed border-[#0E0F12]/20 p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono-code uppercase text-[#5B6270] block mb-3">
                    Upcoming Field Note · 0{slot + 1}
                  </span>
                  <h3 className="font-serif-display text-xl font-bold text-[#0E0F12]/70 mb-2">
                    Coming soon — next note from live client delivery
                  </h3>
                  <p className="text-xs text-[#5B6270] leading-relaxed">
                    Reserved for upcoming case observations from Will, Gordon, Vandan and Sen. No placeholder titles
                    invented.
                  </p>
                </div>
                <span className="text-xs font-mono-code text-[#5B6270]">In drafting</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA & CONVERSATION FORM */}
      <section id="chapeau-contact" className="py-16 lg:py-24 px-6 lg:px-12 bg-[#0E0F12] text-[#F4F1EA]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono-code uppercase tracking-wider text-[#D7263D] mb-3">
              Start a Conversation
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#F4F1EA] mb-4">
              Need more than <em className="italic font-normal text-[#D7263D]">advice</em>?
            </h2>
            <p className="text-base text-[#F4F1EA]/80 leading-relaxed mb-8">
              Tell us where you’re trying to get to and what’s getting in the way.
            </p>

            <div className="rounded-2xl bg-[#15171C] border border-[#F4F1EA]/12 p-6 mb-8">
              <p className="text-xs font-mono-code uppercase tracking-wider text-[#D7263D] mb-4">
                What happens next
              </p>
              <ol className="space-y-3 text-sm text-[#F4F1EA]/85">
                <li className="flex items-start gap-3">
                  <span className="font-mono-code text-xs text-[#D7263D] mt-0.5">01.</span>
                  <span>We read what you send.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono-code text-xs text-[#D7263D] mt-0.5">02.</span>
                  <span>If it looks like a fit, we arrange a short conversation.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-mono-code text-xs text-[#D7263D] mt-0.5">03.</span>
                  <span>If we’re not the right people, we’ll say so clearly.</span>
                </li>
              </ol>
            </div>

            <div className="text-xs text-[#F4F1EA]/70 space-y-1.5">
              <p>
                <strong>Direct Email:</strong> vandan.mandloi@chapeaucollective.com
              </p>
              <p>
                <strong>Studio HQ:</strong> Glasgow, G3 8AT, Scotland
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {formSubmitted ? (
              <div
                role="status"
                className="rounded-2xl bg-[#15171C] border border-[#3DDC97] p-8 text-center"
              >
                <ChapeauHatIcon className="w-12 h-8 text-[#F4F1EA] mx-auto mb-4" />
                <h3 className="font-serif-display text-2xl font-bold text-[#F4F1EA] mb-2">
                  Chapeau. Your note is with the Collective.
                </h3>
                <p className="text-sm text-[#F4F1EA]/80 mb-6">
                  Thank you, <strong>{formName}</strong>. We will review your note regarding{' '}
                  <strong>{formOption}</strong> and reply via <strong>{formContactMethod}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="px-5 py-2.5 rounded-lg bg-[#D7263D] text-white text-sm font-semibold hover:bg-[#B81E32]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleFormSubmit}
                noValidate
                className="rounded-2xl bg-[#15171C] border border-[#F4F1EA]/12 p-6 sm:p-10 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ch-name" className="block text-xs font-mono-code uppercase text-[#F4F1EA]/80 mb-1.5">
                      Name *
                    </label>
                    <input
                      id="ch-name"
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0E0F12] border border-[#F4F1EA]/20 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D7263D]"
                    />
                    {formErrors.name && <p className="text-xs text-[#D7263D] mt-1">{formErrors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="ch-business" className="block text-xs font-mono-code uppercase text-[#F4F1EA]/80 mb-1.5">
                      Business
                    </label>
                    <input
                      id="ch-business"
                      type="text"
                      value={formBusiness}
                      onChange={(e) => setFormBusiness(e.target.value)}
                      placeholder="Company name"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0E0F12] border border-[#F4F1EA]/20 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D7263D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ch-email" className="block text-xs font-mono-code uppercase text-[#F4F1EA]/80 mb-1.5">
                      Email *
                    </label>
                    <input
                      id="ch-email"
                      type="email"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="you@company.co.uk"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0E0F12] border border-[#F4F1EA]/20 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D7263D]"
                    />
                    {formErrors.email && <p className="text-xs text-[#D7263D] mt-1">{formErrors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="ch-website" className="block text-xs font-mono-code uppercase text-[#F4F1EA]/80 mb-1.5">
                      Website
                    </label>
                    <input
                      id="ch-website"
                      type="url"
                      value={formWebsite}
                      onChange={(e) => setFormWebsite(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0E0F12] border border-[#F4F1EA]/20 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D7263D]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ch-topic" className="block text-xs font-mono-code uppercase text-[#F4F1EA]/80 mb-1.5">
                    What do you want to talk about? *
                  </label>
                  <textarea
                    id="ch-topic"
                    rows={3}
                    value={formTopic}
                    onChange={(e) => setFormTopic(e.target.value)}
                    placeholder="Where you're trying to get to and what's getting in the way..."
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0E0F12] border border-[#F4F1EA]/20 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D7263D]"
                  />
                  {formErrors.topic && <p className="text-xs text-[#D7263D] mt-1">{formErrors.topic}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="ch-option" className="block text-xs font-mono-code uppercase text-[#F4F1EA]/80 mb-1.5">
                      Which option feels closest?
                    </label>
                    <select
                      id="ch-option"
                      value={formOption}
                      onChange={(e) => setFormOption(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0E0F12] border border-[#F4F1EA]/20 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D7263D]"
                    >
                      <option value="Marketing Sprint">Marketing Sprint</option>
                      <option value="Growth Retainer">Growth Retainer</option>
                      <option value="AI Build Lab">AI Build Lab</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="ch-contact-method" className="block text-xs font-mono-code uppercase text-[#F4F1EA]/80 mb-1.5">
                      Preferred contact method
                    </label>
                    <select
                      id="ch-contact-method"
                      value={formContactMethod}
                      onChange={(e) => setFormContactMethod(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0E0F12] border border-[#F4F1EA]/20 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D7263D]"
                    >
                      <option value="Email">Email</option>
                      <option value="Phone / Call">Phone / Call</option>
                      <option value="Video Call">Video Call</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-lg bg-[#D7263D] hover:bg-[#B81E32] text-white font-semibold text-base transition-colors"
                >
                  Let’s talk
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="bg-[#090A0C] text-[#F4F1EA]/70 py-12 px-6 lg:px-12 border-t border-[#F4F1EA]/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-[#F4F1EA]/10">
          <div className="flex items-center gap-3">
            <ChapeauHatIcon className="w-7 h-5 text-[#F4F1EA]" />
            <div>
              <p className="font-serif-display text-xl font-bold text-[#F4F1EA]">The Chapeau Collective</p>
              <p className="text-xs text-[#F4F1EA]/60">Senior direction · Practical delivery · Glasgow, G3 8AT</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a
              href="mailto:vandan.mandloi@chapeaucollective.com"
              className="hover:text-[#F4F1EA] transition-colors"
            >
              vandan.mandloi@chapeaucollective.com
            </a>
            <a
              href="https://www.linkedin.com/company/chapeau-collective/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F4F1EA] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.chapeaucollective.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F4F1EA] transition-colors"
            >
              Privacy &amp; Cookie Policy
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5B6270]">
          <span>© 2026 Chapeau. All rights reserved.</span>
          <span>Concept by Emmanuel · createwithme.online</span>
        </div>
      </footer>
    </div>
  );
};
