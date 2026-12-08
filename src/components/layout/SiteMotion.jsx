import { useLayoutEffect } from 'react';
import '../../css/motion.css';

const targets = [
  '.gg-hero__copy > *', '.gg-hero__visual', '.rp-hero > *',
  '.gg-hero__details > p', '.gg-hero__details > .gg-actions', '.gg-hero__landscape',
  '.gg-intro > .gg-section-label', '.gg-intro h2', '.gg-intro p', '.gg-section-heading', '.gg-business-tile',
  '.gg-business-row', '.gg-feature__inner > *', '.gg-paths__grid > a',
  '.gg-company-content > *', '.gg-company-services article',
  '.rp-spread > .gg-section-label', '.rp-spread > div > h2', '.rp-spread > div > p', '.rp-section-head', '.rp-team article',
  '.rp-timeline article', '.rp-projects article', '.rp-pillars article',
  '.rp-contact > *', '.rp-location h2', '.rp-project-band h2',
  '.rp-sustain-banner h2', '.gg-footer__top', '.gg-footer__middle',
  '.rp-invest-facts > div', '.rp-invest-thesis article', '.rp-invest-terms > div',
  '.rp-invest-report > div', '.rp-invest-governance details',
].join(',');

export default function SiteMotion() {
  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const seen = new WeakSet();
    const animations = new Set();
    const pending = new Set();
    const reveal = target => {
      target.classList.remove('gg-motion-pending');
      pending.delete(target);
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (preference.matches || target.contains(document.activeElement)) {
          reveal(target);
          return;
        }
        const siblings = [...target.parentElement.children].filter(el => el.matches(targets));
        const delay = Math.min(Math.max(siblings.indexOf(target), 0) * 65, 195);
        const animation = target.animate([
          { opacity: 0, transform: 'translateY(22px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ], { duration: 700, delay, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        reveal(target);
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation)).catch(() => {});
      });
    }, { threshold: 0, rootMargin: '0px 0px 60px 0px' });
    const scan = () => {
      document.querySelectorAll(targets).forEach(el => {
        if (seen.has(el)) return;
        seen.add(el);
        if (preference.matches) return;
        el.classList.add('gg-motion-pending');
        pending.add(el);
        observer.observe(el);
      });
    };
    const mutations = new MutationObserver(scan);
    mutations.observe(document.getElementById('root'), { childList: true, subtree: true });
    const onPreference = () => {
      if (preference.matches) {
        animations.forEach(animation => animation.cancel());
        pending.forEach(reveal);
        observer.disconnect();
      }
    };
    const onFocus = event => {
      pending.forEach(target => {
        if (target.contains(event.target)) {
          observer.unobserve(target);
          reveal(target);
        }
      });
    };
    scan();
    preference.addEventListener('change', onPreference);
    document.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      animations.forEach(animation => animation.cancel());
      pending.forEach(reveal);
      preference.removeEventListener('change', onPreference);
      document.removeEventListener('focusin', onFocus);
    };
  }, []);
  return null;
}
