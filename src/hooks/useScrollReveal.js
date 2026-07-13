import { useEffect, useRef } from 'react';

/**
 * Attaches scroll-reveal animation to a ref'd element.
 * Uses IntersectionObserver — zero layout thrash, GPU-accelerated.
 */
export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);
  const threshold = options.threshold ?? 0.05;
  const rootMargin = options.rootMargin ?? '0px 0px 200px 0px';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed');
          observer.unobserve(el); // fire once only
        }
      },
      {
        threshold,
        // Positive bottom margin triggers 200px before entry to prevent
        // bottom-of-page elements from being blocked by scroll limits.
        rootMargin,
      }
    );

    observer.observe(el);

    // Fallback: if the element is already in view on mount (or the
    // observer never fires), reveal it after 1.8 s.
    const fallback = setTimeout(() => {
      if (el && !el.classList.contains('revealed')) {
        el.classList.add('revealed');
      }
    }, 1800);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [threshold, rootMargin]);

  return ref;
};

/**
 * Batch observer — attaches reveal to ALL .reveal children of a container.
 * More efficient than one hook per element.
 */
export const useRevealChildren = (selector = '.reveal, .reveal-left, .reveal-right, .reveal-scale') => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll(selector);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        // Positive bottom margin triggers 200px before entry to prevent
        // bottom-of-page elements from being blocked by scroll limits.
        threshold: 0.05,
        rootMargin: '0px 0px 200px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Safety fallback: after 1.8 s force-reveal anything the observer
    // missed (elements already in view on load, or at the very bottom
    // of a long page where the scroll threshold was never crossed).
    const fallback = setTimeout(() => {
      elements.forEach((el) => {
        if (!el.classList.contains('revealed')) {
          el.classList.add('revealed');
        }
      });
    }, 1800);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [selector]);

  return containerRef;
};
