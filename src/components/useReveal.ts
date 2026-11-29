import { useEffect } from 'react';

/**
 * Lightweight scroll-reveal: marks every [data-reveal] element once it
 * enters the viewport. One shared IntersectionObserver, no re-renders, GPU-only
 * (opacity/transform) transitions — keeps scrolling buttery on phones.
 */
export function useReveal(deps: unknown[] = [], autoSelector?: string) {
  useEffect(() => {
    if (autoSelector) {
      document.querySelectorAll<HTMLElement>(autoSelector).forEach((el, i) => {
        if (el.closest('[data-reveal]') || el.querySelector('[data-reveal]')) return;
        el.setAttribute('data-reveal', '');
        el.style.transitionDelay = `${(i % 4) * 60}ms`;
      });
      const secs = Array.from(document.querySelectorAll<HTMLElement>('section')).filter((sec) => !sec.parentElement?.closest('section'));
      secs.forEach((sec, i) => {
        if (i > 0) sec.setAttribute('data-cv', '');
      });
    }
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="in"])'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.setAttribute('data-reveal', 'in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Adds a `scrolled` flag to the sticky header without React state churn. */
export function useHeaderShadow(id: string) {
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        el.toggleAttribute('data-scrolled', window.scrollY > 12);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [id]);
}
