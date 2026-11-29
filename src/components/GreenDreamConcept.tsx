import React, { useCallback, useRef, useState } from 'react';
import {
  Leaf,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Check,
  Phone,
  MessageSquare,
  Sprout,
  Shovel,
  Flower2,
  Trees,
  Layers,
  Instagram,
  Heart,
  Camera,
} from 'lucide-react';
import { validateGreenDreamQuote } from '../utils/conceptLogic';
import { useReveal, useHeaderShadow } from './useReveal';

/* ------------------------------------------------------------------ */
/*  REAL BRAND FACTS (all sourced from @greendream.landscapes)         */
/*  · Owner: Brianna · "Woman Owned Business"                           */
/*  · Tagline on her Nov 12, 2026 flyer: "Dream It... We'll Green It!"  */
/*  · Services on flyer: Lawn Care, Mulching, Plantings, Cleanups,      */
/*    Hardscapes "And More!"  · Phone on flyer: 401-500-5339            */
/* ------------------------------------------------------------------ */

const PHONE_DISPLAY = '401-500-5339';
const PHONE_TEL = 'tel:+14015005339';
const PHONE_SMS = 'sms:+14015005339';
const IG_URL = 'https://www.instagram.com/greendream.landscapes/';
const IMG = (name: string) => `/images/greendream/${name}`;

const TOWNS = [
  { id: 'attleboro', name: 'Attleboro', state: 'MA', home: true, note: 'Home base · Hemlock Drive', img: 'hemlock-house.webp', caption: 'Hemlock Drive Attleboro Mass Fall cleanup', date: 'Nov 20, 2026', post: 'https://www.instagram.com/greendream.landscapes/p/Df-YXcVloox/' },
  { id: 'north-attleboro', name: 'North Attleboro', state: 'MA', note: 'South Washington Street', img: 'attleboro-driveway.webp', caption: 'North Attleboro Mass Fall cleanup', date: 'Nov 23, 2026', post: 'https://www.instagram.com/greendream.landscapes/p/DgGGVKoFuDT/' },
  { id: 'plainville', name: 'Plainville', state: 'MA', note: 'Two cleanups in one day', img: 'hemlock-lawn.webp', caption: '2 Fall cleanups today! Plainville Mass and Seekonk Mass', date: 'Nov 18, 2026', post: 'https://www.instagram.com/greendream.landscapes/p/Df5XPOaFrVF/' },
  { id: 'seekonk', name: 'Seekonk', state: 'MA', note: 'Two cleanups in one day', img: 'hemlock-after-2.webp', caption: '2 Fall cleanups today! Plainville Mass and Seekonk Mass', date: 'Nov 18, 2026', post: 'https://www.instagram.com/greendream.landscapes/p/Df5XPOaFrVF/' },
  { id: 'rehoboth', name: 'Rehoboth', state: 'MA', note: 'Big wooded lots', img: 'rehoboth-before.webp', caption: 'Beautiful yard in Rehoboth Mass Fall Cleanup', date: 'Nov 14, 2026', post: 'https://www.instagram.com/greendream.landscapes/p/DfvID8fFuul/' },
  { id: 'pawtucket', name: 'Pawtucket', state: 'RI', note: 'For a Pawtucket K9 officer', img: 'pawtucket-well.webp', caption: 'Another great fall cleanup! Worked for a Pawtucket k9 Officer', date: 'Nov 17, 2026', post: 'https://www.instagram.com/greendream.landscapes/p/Df2lhbAFutr/' },
  { id: 'lincoln', name: 'Lincoln', state: 'RI', note: 'Blackstone Valley', img: 'pawtucket-yard.webp', caption: 'Another great job on a fall cleanup! Lincoln Rhode Island Today!', date: 'Nov 16, 2026', post: 'https://www.instagram.com/greendream.landscapes/p/Df0VaYuFl8m/' },
] as const;

const SERVICES = [
  { id: 'cleanups', icon: Leaf, name: 'Fall & Spring Cleanups', desc: 'Leaves blown off lawns, beds, driveways and walkways, then cleared away, so the yard goes into winter clean.', featured: true },
  { id: 'lawn', icon: Sprout, name: 'Lawn Care', desc: 'Keeping lawns sharp, healthy and looking their best through the growing season.' },
  { id: 'mulch', icon: Layers, name: 'Mulching', desc: 'Fresh mulch for garden and foundation beds, for clean lines and instant curb appeal.' },
  { id: 'plantings', icon: Flower2, name: 'Plantings', desc: 'New shrubs, flowers and greenery to bring beds and borders back to life.' },
  { id: 'hardscapes', icon: Shovel, name: 'Hardscapes', desc: 'Stone, borders and outdoor features that give your yard structure.' },
  { id: 'transform', icon: Trees, name: 'Yard Transformations', desc: 'Full makeovers for tired or overgrown yards, like our South Washington Street project in North Attleboro.' },
];

const GALLERY = [
  { img: 'hemlock-house.webp', town: 'Attleboro, MA', label: 'Fall cleanup · Hemlock Drive', post: 'https://www.instagram.com/greendream.landscapes/p/Df-YXcVloox/' },
  { img: 'attleboro-driveway.webp', town: 'Attleboro, MA', label: 'Fall cleanup · Nov 24', post: 'https://www.instagram.com/greendream.landscapes/p/DgI4Nh1ljTB/' },
  { img: 'pawtucket-well.webp', town: 'Pawtucket, RI', label: 'Fall cleanup for a K9 officer', post: 'https://www.instagram.com/greendream.landscapes/p/Df2lhbAFutr/' },
  { img: 'hemlock-lawn.webp', town: 'Attleboro, MA', label: 'Clean lawn, ready for winter', post: 'https://www.instagram.com/greendream.landscapes/p/Df-YXcVloox/' },
  { img: 'rehoboth-before.webp', town: 'Rehoboth, MA', label: 'Before: a big wooded lot', post: 'https://www.instagram.com/greendream.landscapes/p/DfvID8fFuul/' },
  { img: 'attleboro-wide.webp', town: 'Attleboro, MA', label: 'Driveway & borders cleared', post: 'https://www.instagram.com/greendream.landscapes/p/DgI4Nh1ljTB/' },
  { img: 'pawtucket-house.webp', town: 'Pawtucket, RI', label: 'Leaves cleared, start to finish', post: 'https://www.instagram.com/greendream.landscapes/p/Df2lhbAFutr/' },
  { img: 'rehoboth-before-2.webp', town: 'Rehoboth, MA', label: 'Before: leaves along the driveway', post: 'https://www.instagram.com/greendream.landscapes/p/DfvID8fFuul/' },
];

const CAPTIONS = [
  { text: 'Hemlock Drive Attleboro Mass Fall cleanup', date: 'Nov 20' },
  { text: '2 Fall cleanups today! Plainville Mass and Seekonk Mass', date: 'Nov 18' },
  { text: 'Another great fall cleanup! Worked for a Pawtucket k9 Officer', date: 'Nov 17' },
  { text: 'Another great job on a fall cleanup! Lincoln Rhode Island Today!', date: 'Nov 16' },
  { text: 'Beautiful yard in Rehoboth Mass Fall Cleanup', date: 'Nov 14' },
  { text: 'Long and Beautiful yard transformation today in North Attleboro Mass. She was very happy with the outcome.', date: 'Jun 30' },
];

/* ------------------------------ Logo ------------------------------ */
const GreenDreamMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="#1E3D2F" />
    <path d="M20 30c0-7 1.5-12.5 8.5-17-1 7.5-3.5 12.5-8.5 17Z" fill="#7BC46E" />
    <path d="M20 30c0-6.5-1.8-11-7.8-14.5 0.6 6.6 3 11 7.8 14.5Z" fill="#5FA35A" />
    <path d="M20 31.5V18" stroke="#E6F2E1" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/* ----------------------- Before / After slider --------------------- */
/* Pointer-driven via refs — zero React re-renders while dragging.     */
const BeforeAfter: React.FC<{ before: string; after: string; alt: string; start?: number }> = ({
  before,
  after,
  alt,
  start = 50,
}) => {
  const wrap = useRef<HTMLDivElement>(null);
  const setPos = useCallback((pct: number) => {
    const el = wrap.current;
    if (!el) return;
    const p = Math.max(2, Math.min(98, pct));
    el.style.setProperty('--pos', `${p}%`);
    const input = el.querySelector('input');
    if (input) input.value = String(Math.round(p));
  }, []);

  const onPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.type === 'pointermove' && e.buttons === 0 && e.pointerType === 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    setPos(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div
      ref={wrap}
      className="ba relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#142B21] select-none touch-pan-y cursor-ew-resize"
      style={{ ['--pos' as string]: `${start}%` }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        onPointer(e);
      }}
      onPointerMove={onPointer}
    >
      <img src={IMG(after)} alt={`After: ${alt}`} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      <img
        src={IMG(before)}
        alt={`Before: ${alt}`}
        loading="lazy"
        decoding="async"
        className="ba-before absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />
      <div className="ba-line absolute inset-y-0 w-[3px] bg-white/95 shadow-[0_0_0_1px_rgba(0,0,0,.08)] pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-xl grid place-items-center text-[#1E3D2F]">
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
        </div>
      </div>
      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/55 text-white text-[11px] font-semibold tracking-[.14em] uppercase pointer-events-none">Before</span>
      <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#5FA35A] text-white text-[11px] font-semibold tracking-[.14em] uppercase pointer-events-none">After</span>
      <input
        type="range"
        min={2}
        max={98}
        defaultValue={start}
        aria-label={`Compare before and after: ${alt}`}
        onInput={(e) => setPos(Number((e.target as HTMLInputElement).value))}
        className="sr-only"
      />
    </div>
  );
};

/* ------------------------- Areas we serve ------------------------- */
const AreasServed: React.FC = () => {
  const [active, setActive] = useState<string>('attleboro');
  const town = TOWNS.find((t) => t.id === active) || TOWNS[0];
  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-5 flex flex-col gap-2.5" role="tablist" aria-label="Towns we serve">
        {TOWNS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            onMouseEnter={() => setActive(t.id)}
            className={`group flex items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left transition-[background-color,color,transform] duration-300 ${
              t.id === active ? 'bg-[#1E3D2F] text-[#FAF7F0] translate-x-1' : 'bg-white text-[#1E3D2F] hover:bg-[#E6F2E1]'
            }`}
          >
            <span className="flex items-center gap-3">
              <MapPin className={`w-5 h-5 shrink-0 ${t.id === active ? 'text-[#D98E32]' : 'text-[#5FA35A]'}`} />
              <span>
                <span className="block font-semibold text-[17px] leading-tight">
                  {t.name}, {t.state}
                  {'home' in t && t.home && <span className="ml-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#D98E32]">Home base</span>}
                </span>
                <span className={`block text-xs mt-0.5 ${t.id === active ? 'text-[#E6F2E1]/80' : 'text-[#3A2E25]/60'}`}>{t.note}</span>
              </span>
            </span>
            <ArrowRight className={`w-4 h-4 transition-transform ${t.id === active ? 'translate-x-1 opacity-100' : 'opacity-30'}`} />
          </button>
        ))}
        <p className="text-sm text-[#3A2E25]/70 pt-3 pl-1">Don’t see your town? Ask. We may still come to you.</p>
      </div>

      <div className="lg:col-span-7">
        <div className="relative h-full min-h-[420px] rounded-[26px] overflow-hidden bg-[#142B21]">
          {TOWNS.map((t) => (
            <img
              key={t.id}
              src={IMG(t.img)}
              alt={`Green Dream fall cleanup in ${t.name}, ${t.state}`}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${t.id === active ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f2119] via-[#0f2119]/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9 text-[#FAF7F0]">
            <p className="text-xs font-mono-code uppercase tracking-[.18em] text-[#D98E32] mb-2">
              {town.name}, {town.state} · {town.date}
            </p>
            <p className="font-serif-display text-2xl sm:text-3xl leading-snug mb-4 max-w-xl">“{town.caption}”</p>
            <a href={town.post} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E6F2E1] hover:text-white">
              See the post <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------- Quote form --------------------------- */
/* Owns its own state so typing never re-renders the rest of the page. */
const QUOTE_SERVICES = ['Fall Cleanups', 'Spring Cleanups', 'Lawn Care', 'Mulching', 'Plantings', 'Hardscapes', 'Yard Transformation'];
const QUOTE_TOWNS = ['Attleboro, MA', 'North Attleboro, MA', 'Plainville, MA', 'Seekonk, MA', 'Rehoboth, MA', 'Pawtucket, RI', 'Lincoln, RI', 'Other'];

export const QuoteForm: React.FC = () => {
  const [services, setServices] = useState<string[]>(['Fall Cleanups']);
  const [contact, setContact] = useState<'Call' | 'Text' | 'Email'>('Text');
  const [photo, setPhoto] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const input = {
      name: String(f.get('name') || ''),
      phone: String(f.get('phone') || ''),
      email: String(f.get('email') || ''),
      town: String(f.get('town') || ''),
      services,
      preferredContact: contact,
      message: String(f.get('message') || ''),
      photoName: photo,
    };
    const v = validateGreenDreamQuote(input);
    setErrors(v.errors);
    if (v.valid) setSent(input.name.split(' ')[0]);
  };

  if (sent) {
    return (
      <div className="rounded-[26px] bg-[#FAF7F0] text-[#1E3D2F] p-10 text-center gd-pop">
        <div className="mx-auto w-16 h-16 rounded-full bg-[#5FA35A] grid place-items-center mb-5">
          <Check className="w-8 h-8 text-white" />
        </div>
        <h3 className="font-serif-display text-3xl font-bold mb-3">Thanks, {sent}! 🌿</h3>
        <p className="text-[#3A2E25]/80 mb-6">Brianna will be in touch shortly about your free quote.</p>
        <button type="button" onClick={() => setSent(null)} className="text-sm font-semibold underline underline-offset-4">
          Send another request
        </button>
      </div>
    );
  }

  const field = 'w-full rounded-xl bg-white border border-[#1E3D2F]/15 px-4 py-3.5 text-[15px] text-[#1E3D2F] placeholder:text-[#3A2E25]/40 outline-none focus:border-[#5FA35A] focus:ring-4 focus:ring-[#5FA35A]/15 transition';
  const err = (k: string) => errors[k] && <p className="mt-1.5 text-xs font-medium text-[#B54A2A]">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-[26px] bg-[#FAF7F0] p-6 sm:p-9 text-[#1E3D2F] shadow-[0_30px_80px_-30px_rgba(0,0,0,.45)]">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[.12em] mb-2">Name</label>
          <input name="name" autoComplete="name" className={field} placeholder="Your name" />
          {err('name')}
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[.12em] mb-2">Phone</label>
          <input name="phone" type="tel" autoComplete="tel" className={field} placeholder="(508) 555-0123" />
          {err('phone')}
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[.12em] mb-2">Email</label>
          <input name="email" type="email" autoComplete="email" className={field} placeholder="you@email.com" />
          {err('email')}
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[.12em] mb-2">Town</label>
          <select name="town" defaultValue="Attleboro, MA" className={field}>
            {QUOTE_TOWNS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {err('town')}
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="block text-xs font-semibold uppercase tracking-[.12em] mb-3">What can we help with?</legend>
        <div className="flex flex-wrap gap-2">
          {QUOTE_SERVICES.map((s) => {
            const on = services.includes(s);
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => setServices((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                  on ? 'bg-[#1E3D2F] border-[#1E3D2F] text-[#FAF7F0]' : 'bg-white border-[#1E3D2F]/15 text-[#1E3D2F] hover:border-[#5FA35A]'
                }`}
              >
                {on && <Check className="w-3.5 h-3.5" />} {s}
              </button>
            );
          })}
        </div>
        {err('services')}
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <div>
          <span className="block text-xs font-semibold uppercase tracking-[.12em] mb-2">Best way to reach you</span>
          <div className="grid grid-cols-3 gap-2">
            {(['Text', 'Call', 'Email'] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={contact === c}
                onClick={() => setContact(c)}
                className={`rounded-xl py-3 text-sm font-semibold border transition-colors ${
                  contact === c ? 'bg-[#5FA35A] border-[#5FA35A] text-white' : 'bg-white border-[#1E3D2F]/15 hover:border-[#5FA35A]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="block text-xs font-semibold uppercase tracking-[.12em] mb-2">Photo of your yard (optional)</span>
          <label className="flex items-center gap-3 rounded-xl bg-white border border-dashed border-[#1E3D2F]/25 px-4 py-3 cursor-pointer hover:border-[#5FA35A] transition-colors">
            <Camera className="w-5 h-5 text-[#5FA35A] shrink-0" />
            <span className="text-sm truncate">{photo || 'Upload a photo for a faster quote'}</span>
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => setPhoto(e.target.files?.[0]?.name || '')} />
          </label>
        </div>
      </div>

      <div className="mt-6">
        <label className="block text-xs font-semibold uppercase tracking-[.12em] mb-2">Anything else?</label>
        <textarea name="message" rows={3} className={field} placeholder="Yard size, timing, anything we should know…" />
      </div>

      <button type="submit" className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E3D2F] hover:bg-[#2A5441] text-[#FAF7F0] py-4 text-base font-semibold transition-colors">
        Get My Free Quote <ArrowRight className="w-5 h-5" />
      </button>
      <p className="mt-3 text-center text-xs text-[#3A2E25]/60">Booking fast for fall, so grab your spot.</p>
    </form>
  );
};

/* =============================== PAGE =============================== */
export const GreenDreamConcept: React.FC = () => {
  useReveal();
  useHeaderShadow('gd-header');

  return (
    <div id="top" className="gd min-h-screen bg-[#FAF7F0] text-[#3A2E25] font-body selection:bg-[#1E3D2F] selection:text-[#FAF7F0]">
      {/* ============ HEADER ============ */}
      <header id="gd-header" className="site-header sticky top-0 z-40 bg-[#FAF7F0] border-b border-transparent">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-5 lg:px-10 h-[72px]">
          <a href="#top" className="flex items-center gap-2.5 shrink-0" aria-label="GreenDream Landscaping home">
            <GreenDreamMark />
            <span className="leading-none">
              <span className="block font-serif-display text-[19px] font-bold text-[#1E3D2F] tracking-tight">GreenDream</span>
              <span className="block text-[10px] font-semibold tracking-[.32em] uppercase text-[#5FA35A] mt-0.5">Landscaping</span>
            </span>
          </a>
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#3A2E25]">
            <a href="#gd-services" className="nav-link">Services</a>
            <a href="#gd-work" className="nav-link">Our Work</a>
            <a href="#gd-areas" className="nav-link">Areas</a>
            <a href="#gd-about" className="nav-link">About</a>
          </nav>
          <div className="flex items-center gap-3 shrink-0">
            <a href={PHONE_TEL} className="hidden md:inline-flex items-center gap-2 text-[15px] font-semibold text-[#1E3D2F]">
              <Phone className="w-4 h-4 text-[#5FA35A]" /> {PHONE_DISPLAY}
            </a>
            <a href="#gd-quote" className="btn-shine px-5 py-2.5 text-sm font-semibold text-[#FAF7F0] bg-[#1E3D2F] rounded-full hover:bg-[#2A5441] transition-colors">
              Free Quote
            </a>
          </div>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-[#0f2119] text-[#FAF7F0]">
        <img
          src={IMG('hemlock-house.webp')}
          alt="A freshly cleaned-up front lawn on Hemlock Drive in Attleboro, MA, by GreenDream Landscaping"
          fetchPriority="high"
          decoding="async"
          className="hero-zoom absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,33,25,.55)_0%,rgba(15,33,25,.25)_35%,rgba(15,33,25,.92)_88%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_0%_100%,rgba(30,61,47,.85),transparent)]" />

        {/* falling leaves (CSS only, GPU transforms) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[8, 22, 41, 63, 78, 90].map((left, i) => (
            <span
              key={left}
              className="leaf absolute -top-8"
              style={{ left: `${left}%`, animationDelay: `${i * 1.9}s`, animationDuration: `${11 + (i % 3) * 3}s`, fontSize: `${14 + (i % 3) * 5}px` }}
            >
              {i % 3 === 0 ? '🍂' : i % 3 === 1 ? '🍁' : '🍃'}
            </span>
          ))}
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-5 lg:px-10 pb-14 lg:pb-20 pt-32">
          <div className="hero-in inline-flex items-center gap-2 rounded-full bg-[#D98E32] text-[#1E3D2F] px-4 py-2 text-sm font-semibold mb-7">
            <Leaf className="w-4 h-4" /> Now booking fall cleanups across MA &amp; RI
          </div>
          <h1 className="hero-in font-serif-display font-bold tracking-tight leading-[.98] text-[clamp(2.9rem,8vw,6.6rem)] max-w-5xl" style={{ animationDelay: '.08s' }}>
            Your yard, <em className="italic font-normal text-[#B9E3A8]">dreamed</em> green.
          </h1>
          <p className="hero-in mt-6 text-lg sm:text-xl text-[#E6F2E1]/90 max-w-2xl leading-relaxed" style={{ animationDelay: '.16s' }}>
            Woman-owned, owner-operated yard care by Brianna. Fall cleanups, lawn care, mulching, plantings and hardscapes
            across Attleboro, North Attleboro, Plainville, Seekonk, Rehoboth, Pawtucket &amp; Lincoln.
          </p>
          <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '.24s' }}>
            <a href="#gd-quote" className="btn-shine inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#D98E32] hover:bg-[#E59B3E] text-[#1E3D2F] font-semibold text-base transition-colors">
              Get a Free Quote <ArrowRight className="w-5 h-5" />
            </a>
            <a href={PHONE_SMS} className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/35 hover:bg-white/10 font-semibold text-base transition-colors">
              <MessageSquare className="w-5 h-5" /> Text {PHONE_DISPLAY}
            </a>
          </div>
          <div className="hero-in mt-12 grid grid-cols-2 sm:grid-cols-4 gap-px rounded-2xl overflow-hidden bg-white/15 max-w-4xl" style={{ animationDelay: '.32s' }}>
            {[
              ['Woman-owned', 'Owner-operated'],
              ['7 towns', 'Across MA & RI'],
              ['66+ posts', 'Real work on Instagram'],
              ['“Dream it…', '…we’ll green it!”'],
            ].map(([a, b]) => (
              <div key={a} className="bg-[#0f2119]/55 px-5 py-4">
                <p className="font-serif-display text-xl font-bold">{a}</p>
                <p className="text-xs text-[#E6F2E1]/75 mt-0.5">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TOWNS MARQUEE ============ */}
      <div className="bg-[#1E3D2F] text-[#E6F2E1] py-4 overflow-hidden border-y border-white/10" aria-label="Towns served">
        <div className="marquee flex w-max gap-10 text-sm font-medium tracking-wide">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-10 shrink-0" aria-hidden={k === 1}>
              {TOWNS.map((t) => (
                <span key={t.id} className="inline-flex items-center gap-2 whitespace-nowrap">
                  <Leaf className="w-3.5 h-3.5 text-[#D98E32]" /> {t.name}, {t.state}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ SERVICES ============ */}
      <section id="gd-services" className="cv py-20 lg:py-28 px-5 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#5FA35A]">What we do</p>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1E3D2F] leading-[1.05] tracking-tight">
                Lawn care, cleanups <em className="italic font-normal">&amp; more.</em>
              </h2>
            </div>
            <p className="lg:col-span-5 text-[17px] leading-relaxed text-[#3A2E25]/80">
              Everything on Brianna’s list, done with the same care whether it’s a quick cleanup or a full yard makeover.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-5">
            {/* Featured: Fall cleanups with photo */}
            <article className="lg:col-span-6 lg:row-span-2 relative min-h-[460px] rounded-[26px] overflow-hidden bg-[#1E3D2F] text-[#FAF7F0] group" data-reveal>
              <img src={IMG('attleboro-driveway.webp')} alt="Driveway and lawn cleared of leaves in Attleboro, MA" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f2119] via-[#0f2119]/55 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-8">
                <span className="self-start rounded-full bg-[#D98E32] text-[#1E3D2F] px-3 py-1 text-xs font-bold uppercase tracking-[.14em] mb-4">Most booked this season</span>
                <h3 className="font-serif-display text-3xl sm:text-4xl font-bold mb-3">Fall &amp; Spring Cleanups</h3>
                <p className="text-[#E6F2E1]/90 max-w-md mb-5">{SERVICES[0].desc}</p>
                <ul className="grid gap-2 text-sm mb-6">
                  {['Leaves cleared from lawns, beds & driveways', 'Beds and borders tidied', 'Before & after photos'].map((x) => (
                    <li key={x} className="flex items-center gap-2"><Check className="w-4 h-4 text-[#B9E3A8]" /> {x}</li>
                  ))}
                </ul>
                <a href="#gd-quote" className="self-start inline-flex items-center gap-2 font-semibold text-[#FAF7F0] border-b border-[#D98E32] pb-1 hover:gap-3 transition-all">
                  Book a cleanup <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>

            {SERVICES.slice(1).map((s, i) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.id}
                  className={`${i === 4 ? 'lg:col-span-6' : 'lg:col-span-3'} card-lift rounded-[22px] bg-white border border-[#1E3D2F]/10 p-7 flex flex-col`}
                  data-reveal
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <span className="w-12 h-12 rounded-2xl bg-[#E6F2E1] grid place-items-center mb-5">
                    <Icon className="w-6 h-6 text-[#1E3D2F]" />
                  </span>
                  <h3 className="font-serif-display text-xl font-bold text-[#1E3D2F] mb-2">{s.name}</h3>
                  <p className="text-sm text-[#3A2E25]/75 leading-relaxed flex-1">{s.desc}</p>
                  <a href="#gd-quote" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3D2F] hover:text-[#D98E32] transition-colors">
                    Get a quote <ArrowRight className="w-4 h-4" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ BEFORE / AFTER ============ */}
      <section id="gd-work" className="cv py-20 lg:py-28 px-5 lg:px-10 bg-[#1E3D2F] text-[#FAF7F0] relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#5FA35A]/15 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#D98E32]">Real yards. Real neighbours.</p>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-bold leading-[1.05] tracking-tight">
                Drag to see the <em className="italic font-normal text-[#B9E3A8]">difference.</em>
              </h2>
            </div>
            <p className="lg:col-span-5 text-[17px] text-[#E6F2E1]/80 leading-relaxed">
              Hemlock Drive, Attleboro. Same yard, before and after a GreenDream fall cleanup. Every photo here is Brianna’s own.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <figure data-reveal>
              <BeforeAfter before="hemlock-before.webp" after="hemlock-after.webp" alt="Hemlock Drive backyard and shed, Attleboro MA" start={55} />
              <figcaption className="mt-4 flex items-center justify-between text-sm">
                <span className="font-semibold">Backyard &amp; shed · Attleboro, MA</span>
                <a href="https://www.instagram.com/greendream.landscapes/p/Df-YXcVloox/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#D98E32] hover:underline">
                  Nov 20 post <ArrowUpRight className="w-4 h-4" />
                </a>
              </figcaption>
            </figure>
            <figure data-reveal style={{ transitionDelay: '120ms' }}>
              <BeforeAfter before="hemlock-before-2.webp" after="hemlock-after-2.webp" alt="Hemlock Drive side lawn, Attleboro MA" start={45} />
              <figcaption className="mt-4 flex items-center justify-between text-sm">
                <span className="font-semibold">Side lawn · Attleboro, MA</span>
                <span className="text-[#E6F2E1]/70">Fall cleanup · Nov 2026</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="cv py-20 lg:py-28 px-5 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10" data-reveal>
            <div>
              <p className="eyebrow text-[#5FA35A]">From the feed</p>
              <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1E3D2F] tracking-tight">Fresh off the job.</h2>
            </div>
            <a href={IG_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#1E3D2F]/20 px-5 py-3 text-sm font-semibold text-[#1E3D2F] hover:bg-[#1E3D2F] hover:text-[#FAF7F0] transition-colors">
              <Instagram className="w-4 h-4" /> @greendream.landscapes
            </a>
          </div>
          <div className="columns-2 lg:columns-4 gap-4 [&>*]:mb-4">
            {GALLERY.map((g, i) => (
              <a
                key={g.img}
                href={g.post}
                target="_blank"
                rel="noreferrer"
                className="group relative block break-inside-avoid rounded-[18px] overflow-hidden bg-[#E6F2E1]"
                data-reveal
                style={{ transitionDelay: `${(i % 4) * 70}ms` }}
              >
                <img src={IMG(g.img)} alt={`${g.label}, ${g.town}`} loading="lazy" decoding="async" className={`w-full ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'} object-cover transition-transform duration-700 group-hover:scale-105`} />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 to-transparent text-white opacity-90 group-hover:opacity-100 transition-opacity">
                  <p className="text-[11px] uppercase tracking-[.14em] text-[#B9E3A8] font-semibold">{g.town}</p>
                  <p className="text-sm font-medium">{g.label}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============ AREAS ============ */}
      <section id="gd-areas" className="cv py-20 lg:py-28 px-5 lg:px-10 bg-[#E6F2E1]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-12" data-reveal>
            <p className="eyebrow text-[#5FA35A]">Areas we serve</p>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1E3D2F] tracking-tight">
              Proudly working across <em className="italic font-normal">MA &amp; RI.</em>
            </h2>
          </div>
          <div data-reveal>
            <AreasServed />
          </div>
        </div>
      </section>

      {/* ============ MEET BRIANNA ============ */}
      <section id="gd-about" className="cv py-20 lg:py-28 px-5 lg:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5" data-reveal>
            <div className="relative">
              <img src={IMG('owner-brianna-flyer.webp')} alt="GreenDream Landscaping flyer featuring owner Brianna" loading="lazy" decoding="async" className="w-full rounded-[26px] shadow-[0_40px_80px_-35px_rgba(30,61,47,.6)]" />
              <div className="absolute -bottom-6 -right-4 sm:-right-8 rounded-2xl bg-white shadow-xl px-5 py-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#E6F2E1] grid place-items-center"><Heart className="w-5 h-5 text-[#D98E32]" /></span>
                <span>
                  <span className="block font-semibold text-[#1E3D2F] text-sm">Woman Owned Business</span>
                  <span className="block text-xs text-[#3A2E25]/60">Owner-operated in Attleboro</span>
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal style={{ transitionDelay: '120ms' }}>
            <p className="eyebrow text-[#5FA35A]">Meet the owner</p>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#1E3D2F] tracking-tight leading-[1.05] mb-6">
              “Dream it… <em className="italic font-normal">we’ll green it!</em>”
            </h2>
            <p className="text-lg leading-relaxed text-[#3A2E25]/85 mb-4">
              GreenDream is owned and run by <strong className="text-[#1E3D2F]">Brianna</strong>. She runs the business herself and shares the before and afters of her work on Instagram.
            </p>
            <p className="text-lg leading-relaxed text-[#3A2E25]/85 mb-8">
              Every yard gets the same care, whether it’s a Rehoboth lot under a blanket of leaves or a front lawn on Hemlock Drive.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: Heart, t: 'Woman-owned', d: 'Run by Brianna' },
                { icon: Camera, t: 'Before & afters', d: 'Shared on Instagram' },
                { icon: MapPin, t: '7 towns', d: 'Across MA & RI' },
              ].map(({ icon: Icon, t, d }) => (
                <div key={t} className="rounded-2xl bg-[#E6F2E1] p-5">
                  <Icon className="w-5 h-5 text-[#1E3D2F] mb-3" />
                  <p className="font-semibold text-[#1E3D2F]">{t}</p>
                  <p className="text-sm text-[#3A2E25]/70">{d}</p>
                </div>
              ))}
            </div>
            <p className="font-script text-4xl text-[#1E3D2F]">Brianna 🫶</p>
          </div>
        </div>
      </section>

      {/* ============ CAPTIONS (social proof) ============ */}
      <section className="cv py-16 bg-[#FAF7F0] border-y border-[#1E3D2F]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 mb-8 flex items-center justify-between" data-reveal>
          <p className="eyebrow text-[#5FA35A] mb-0">Straight from Brianna’s feed</p>
          <a href={IG_URL} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#1E3D2F] hover:text-[#D98E32]">Follow along <ArrowUpRight className="w-4 h-4" /></a>
        </div>
        <div className="marquee marquee-slow flex w-max gap-5">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-5 shrink-0" aria-hidden={k === 1}>
              {CAPTIONS.map((c) => (
                <figure key={c.text} className="w-[340px] shrink-0 rounded-2xl bg-white border border-[#1E3D2F]/10 p-6">
                  <Instagram className="w-5 h-5 text-[#D98E32] mb-3" />
                  <blockquote className="font-serif-display text-lg text-[#1E3D2F] leading-snug">“{c.text}”</blockquote>
                  <figcaption className="mt-3 text-xs text-[#3A2E25]/60">@greendream.landscapes · {c.date}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="cv py-20 lg:py-24 px-5 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1E3D2F] tracking-tight mb-10" data-reveal>Easy as 1, 2, 3.</h2>
          <ol className="grid md:grid-cols-3 gap-5">
            {[
              ['Send your address or a few photos', 'Text, call or use the form. A photo gets you a faster quote.'],
              ['We schedule your job', 'Brianna confirms the details and books a time that works for you.'],
              ['Come home to a yard you love', 'Leaves gone, beds tidy, and before & after photos to show for it.'],
            ].map(([t, d], i) => (
              <li key={t} className="relative rounded-[22px] bg-white border border-[#1E3D2F]/10 p-8" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="font-serif-display text-6xl font-bold text-[#E6F2E1] absolute top-4 right-6 select-none">0{i + 1}</span>
                <p className="relative font-semibold text-lg text-[#1E3D2F] mb-2 pr-12">{t}</p>
                <p className="relative text-[#3A2E25]/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ QUOTE ============ */}
      <section id="gd-quote" className="cv py-20 lg:py-28 px-5 lg:px-10 bg-[#1E3D2F] text-[#FAF7F0] relative overflow-hidden">
        <img src={IMG('hemlock-lawn.webp')} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover opacity-[.12]" />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28" data-reveal>
            <p className="eyebrow text-[#D98E32]">Free quote</p>
            <h2 className="font-serif-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05] mb-6">
              Let’s make your yard a <em className="italic font-normal text-[#B9E3A8]">GreenDream.</em>
            </h2>
            <p className="text-lg text-[#E6F2E1]/85 mb-8">Tell us a little about your yard. Brianna will get back to you with a free, no-pressure quote.</p>
            <div className="grid gap-3">
              <a href={PHONE_TEL} className="flex items-center gap-4 rounded-2xl bg-white/10 hover:bg-white/15 px-5 py-4 transition-colors">
                <Phone className="w-5 h-5 text-[#D98E32]" />
                <span><span className="block text-xs text-[#E6F2E1]/70">Call or text Brianna</span><span className="block font-semibold text-lg">{PHONE_DISPLAY}</span></span>
              </a>
              <a href={IG_URL} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl bg-white/10 hover:bg-white/15 px-5 py-4 transition-colors">
                <Instagram className="w-5 h-5 text-[#D98E32]" />
                <span><span className="block text-xs text-[#E6F2E1]/70">DM us on Instagram</span><span className="block font-semibold text-lg">@greendream.landscapes</span></span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal style={{ transitionDelay: '120ms' }}>
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-[#0f2119] text-[#E6F2E1]/80 px-5 lg:px-10 pt-16 pb-28 lg:pb-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <GreenDreamMark />
              <span className="font-serif-display text-xl font-bold text-[#FAF7F0]">GreenDream Landscaping</span>
            </div>
            <p className="max-w-sm">Woman-owned yard care from Attleboro, MA. Dream it… we’ll green it!</p>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[.16em] text-[#D98E32] font-semibold mb-3">Serving</p>
            <p className="leading-relaxed">{TOWNS.map((t) => `${t.name}, ${t.state}`).join(' · ')}</p>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[.16em] text-[#D98E32] font-semibold mb-3">Contact</p>
            <a href={PHONE_TEL} className="block font-semibold text-[#FAF7F0] mb-1">{PHONE_DISPLAY}</a>
            <a href={IG_URL} target="_blank" rel="noreferrer" className="block hover:text-white">@greendream.landscapes</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-[#E6F2E1]/50">
          <span>© {new Date().getFullYear()} GreenDream Landscaping</span>
          <span>Website concept by Emmanuel · createwithme.online</span>
        </div>
      </footer>

      {/* ============ MOBILE STICKY BAR ============ */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 gap-2 p-3 bg-[#FAF7F0] border-t border-[#1E3D2F]/10 shadow-[0_-10px_30px_-15px_rgba(0,0,0,.25)]">
        <a href={PHONE_SMS} className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1E3D2F]/20 py-3 font-semibold text-[#1E3D2F]">
          <MessageSquare className="w-4 h-4" /> Text us
        </a>
        <a href="#gd-quote" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3D2F] py-3 font-semibold text-[#FAF7F0]">
          Free Quote
        </a>
      </div>
    </div>
  );
};
