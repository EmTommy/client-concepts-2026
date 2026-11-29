import React, { useState, useEffect } from 'react';
import { EyeOff, Eye, Layers } from 'lucide-react';
import { GreenDreamConcept } from './components/GreenDreamConcept';
import { ChapeauConcept } from './components/ChapeauConcept';
import { BlueStarConcept } from './components/BlueStarConcept';

export type ConceptId = 'greendream' | 'chapeau' | 'bluestar';

interface ConceptMeta {
  id: ConceptId;
  shortLabel: string;
  fullTitle: string;
  location: string;
  seoTitle: string;
}

const CONCEPTS: ConceptMeta[] = [
  {
    id: 'greendream',
    shortLabel: '1. Green Dream Landscapes',
    fullTitle: 'Green Dream Landscapes',
    location: 'Attleboro, MA',
    seoTitle: 'Green Dream Landscapes | Fall Cleanups & Yard Care in Attleboro, MA',
  },
  {
    id: 'chapeau',
    shortLabel: '2. The Chapeau Collective',
    fullTitle: 'The Chapeau Collective',
    location: 'Glasgow, UK',
    seoTitle: 'The Chapeau Collective | Senior Marketing & Practical AI for Growing Businesses, Glasgow',
  },
  {
    id: 'bluestar',
    shortLabel: '3. Blue Star Roofing Inc.',
    fullTitle: 'Blue Star Roofing Inc.',
    location: 'Orlando, FL',
    seoTitle: 'Commercial & Residential Roofing Contractor in Orlando, FL | Blue Star Roofing Inc.',
  },
];

// Per-client deploys set VITE_CONCEPT (greendream | chapeau | bluestar):
// the site is locked to that concept and the studio switcher is hidden.
const LOCKED = ((import.meta as any).env?.VITE_CONCEPT || '').toLowerCase() as ConceptId | '';
const IS_LOCKED = LOCKED === 'greendream' || LOCKED === 'chapeau' || LOCKED === 'bluestar';

function getInitialConcept(): ConceptId {
  if (IS_LOCKED) return LOCKED as ConceptId;
  if (typeof window === 'undefined') return 'greendream';
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('concept') || params.get('site') || '').toLowerCase();
  if (raw.includes('chapeau')) return 'chapeau';
  if (raw.includes('blue') || raw.includes('roof')) return 'bluestar';
  return 'greendream';
}

export default function App() {
  const [activeConcept, setActiveConcept] = useState<ConceptId>(getInitialConcept);
  const [switcherMinimized, setSwitcherMinimized] = useState(false);

  useEffect(() => {
    const current = CONCEPTS.find((c) => c.id === activeConcept) || CONCEPTS[0];
    document.title = current.seoTitle;

    if (!IS_LOCKED) {
      const url = new URL(window.location.href);
      url.searchParams.set('concept', activeConcept);
      window.history.replaceState({}, '', url.toString());
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeConcept]);

  return (
    <div className="relative min-h-screen">
      {/* Render each client website concept separately as a standalone full-page website */}
      <main>
        {activeConcept === 'greendream' && <GreenDreamConcept />}
        {activeConcept === 'chapeau' && <ChapeauConcept />}
        {activeConcept === 'bluestar' && <BlueStarConcept />}
      </main>

      {/* Compact Floating Studio Switcher Dock (hidden on locked client deploys) */}
      {!IS_LOCKED && (
      <aside
        aria-label="Client Website Concept Switcher"
        className="fixed bottom-20 lg:bottom-3 right-3 z-50 flex items-center"
      >
        {switcherMinimized ? (
          <button
            type="button"
            onClick={() => setSwitcherMinimized(false)}
            aria-label="Show concept switcher"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900/90 text-white text-xs font-medium shadow-lg border border-white/15 backdrop-blur-md hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <span>Switch Concept (3)</span>
          </button>
        ) : (
          <div className="flex items-center gap-1 p-1.5 rounded-xl bg-neutral-950/95 text-white shadow-2xl border border-white/15 backdrop-blur-md">
            <div
              role="tablist"
              aria-label="Separate client concepts"
              className="flex items-center gap-1"
            >
              {CONCEPTS.map((concept) => {
                const isActive = activeConcept === concept.id;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveConcept(concept.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-neutral-950 shadow-sm'
                        : 'text-neutral-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {concept.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSwitcherMinimized(true)}
              aria-label="Minimize concept switcher for standalone preview"
              title="Minimize switcher for standalone client presentation"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            >
              <EyeOff className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </aside>
      )}
    </div>
  );
}
