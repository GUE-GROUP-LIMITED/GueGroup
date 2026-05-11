import { useEffect, useRef } from 'react';

/**
 * Parallax scroll effect.
 * Uses requestAnimationFrame + CSS custom property for GPU-accelerated transform.
 * @param {number} speed - parallax multiplier (0 = static, 0.5 = half speed, negative = reverse)
 */
const useParallax = (speed = 0.35) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced-motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = null;
    let lastScroll = -1;

    const update = () => {
      const scrollY = window.scrollY;
      if (scrollY === lastScroll) {
        raf = requestAnimationFrame(update);
        return;
      }
      lastScroll = scrollY;
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const viewH = window.innerHeight;
      const offset = (centerY - viewH / 2) * speed;
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
      raf = requestAnimationFrame(update);
    };

    raf = requestAnimationFrame(update);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  return ref;
};

export default useParallax;
