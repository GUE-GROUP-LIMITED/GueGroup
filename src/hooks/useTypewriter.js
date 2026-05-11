import { useState, useEffect, useRef } from 'react';

/**
 * Typewriter effect hook.
 * @param {string[]} texts - Array of strings to cycle through
 * @param {object} opts
 * @param {number} opts.typeSpeed  - ms per character typed (default 70)
 * @param {number} opts.deleteSpeed - ms per character deleted (default 35)
 * @param {number} opts.pauseTime  - ms to pause at end of word (default 2200)
 * @param {boolean} opts.loop     - whether to loop (default true)
 */
const useTypewriter = (texts = [], opts = {}) => {
  const {
    typeSpeed = 70,
    deleteSpeed = 35,
    pauseTime = 2200,
    loop = true,
  } = opts;

  const [display, setDisplay] = useState('');
  const [phase, setPhase] = useState('typing'); // typing | pausing | deleting
  const [textIdx, setTextIdx] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!texts.length) return;
    const current = texts[textIdx];

    const clear = () => clearTimeout(timeoutRef.current);

    if (phase === 'typing') {
      if (display.length < current.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplay(current.slice(0, display.length + 1));
        }, typeSpeed);
      } else {
        timeoutRef.current = setTimeout(() => setPhase('pausing'), pauseTime);
      }
    }

    if (phase === 'pausing') {
      timeoutRef.current = setTimeout(() => setPhase('deleting'), 300);
    }

    if (phase === 'deleting') {
      if (display.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplay((d) => d.slice(0, -1));
        }, deleteSpeed);
      } else {
        if (loop || textIdx < texts.length - 1) {
          setTextIdx((i) => (i + 1) % texts.length);
          setPhase('typing');
        }
      }
    }

    return clear;
  }, [display, phase, textIdx, texts, typeSpeed, deleteSpeed, pauseTime, loop]);

  return display;
};

export default useTypewriter;
