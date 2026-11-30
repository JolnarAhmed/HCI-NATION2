import { useEffect, useRef } from 'react';

/**
 * Scroll-driven "page peel" for the Home page.
 *
 * Instead of firing a fixed-length CSS animation on the first wheel tick, the
 * wheel / touch input drives a 0..1 progress value. A requestAnimationFrame loop
 * eases the rendered progress toward that target (frame-rate independent), and
 * writes only transform + opacity straight to the element, so React never
 * re-renders during the gesture and everything stays on the compositor.
 *
 *  - scroll past the end of the page a little and release: the paper settles back
 *  - scroll past the threshold: the paper glides the rest of the way and
 *    onComplete() runs (the next page then "unpeels" in, see Paper.jsx)
 */

export const peelAt = (p) => `rotate(${-8 * p}deg) translate(${-10 * p}%, ${-110 * p}%)`;
export const PEEL_END = peelAt(1);
export const PEEL_REST = peelAt(0);
export const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const COMMIT = 0.3; // progress needed to commit to the next page
const WHEEL_RANGE = 500; // wheel pixels for a full peel
const TOUCH_RANGE = 260; // touch drag pixels for a full peel
const EASE = 0.16; // fraction of the remaining distance covered per 16.7ms frame

export default function usePeel(ref, { enabled, onComplete }) {
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;

    const reduce = prefersReducedMotion();
    let target = 0;
    let cur = 0;
    let raf = 0;
    let last = 0;
    let timer = 0;
    let done = false;
    let touchY = null;

    const atBottom = () =>
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const modalOpen = () => !!document.querySelector('dialog[open]');
    const clamp = (n) => Math.min(1, Math.max(0, n));

    const paint = () => {
      if (cur < 0.0005) {
        el.style.transform = '';
        el.style.opacity = '';
      } else {
        el.style.transform = peelAt(cur);
        el.style.opacity = String(1 - 0.9 * cur);
      }
    };

    const tick = (t) => {
      const dt = Math.min(48, t - (last || t));
      last = t;
      cur += (target - cur) * (1 - Math.pow(1 - EASE, dt / 16.67));
      if (Math.abs(target - cur) < 0.001) cur = target;

      if (target === 1 && cur > 0.97) {
        cur = 1;
        paint();
        done = true;
        raf = 0;
        onCompleteRef.current();
        return;
      }
      paint();
      if (target === 0 && cur === 0) {
        raf = 0;
        last = 0;
        el.style.willChange = '';
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (raf || done) return;
      el.style.willChange = 'transform, opacity';
      raf = requestAnimationFrame(tick);
    };

    const settle = () => {
      if (done) return;
      target = target >= COMMIT ? 1 : 0;
      kick();
    };

    const onWheel = (e) => {
      if (done || modalOpen()) return;
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      if (target === 0 && (dy <= 0 || !atBottom())) return;
      if (reduce) {
        if (dy > 40) {
          done = true;
          onCompleteRef.current();
        }
        return;
      }
      target = clamp(target + dy / WHEEL_RANGE);
      clearTimeout(timer);
      if (target >= COMMIT) {
        target = 1;
        kick();
        return;
      }
      kick();
      timer = setTimeout(settle, 140);
    };

    const onTouchStart = (e) => {
      touchY = !done && !modalOpen() && atBottom() ? e.touches[0].clientY : null;
    };
    const onTouchMove = (e) => {
      if (touchY == null || done || reduce) return;
      const dy = touchY - e.touches[0].clientY;
      target = dy > 0 ? clamp(dy / TOUCH_RANGE) : 0;
      kick();
    };
    const onTouchEnd = () => {
      if (touchY == null || done) return;
      touchY = null;
      if (reduce) return;
      settle();
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      el.style.transform = '';
      el.style.opacity = '';
      el.style.willChange = '';
    };
  }, [ref, enabled]);
}
