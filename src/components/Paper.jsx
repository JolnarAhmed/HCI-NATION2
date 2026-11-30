import { useLayoutEffect, useRef } from 'react';
import usePeel, { PEEL_END, PEEL_REST, prefersReducedMotion } from '../hooks/usePeel';
import { useDiary } from '../store';

export default function Paper({ children }) {
  const ref = useRef(null);
  const prevTab = useRef(null);
  const { tab, go, theme } = useDiary();

  // Scrolling past the end of Home peels the page away to "All entries".
  usePeel(ref, { enabled: tab === 0, onComplete: () => go(1) });

  // Every page change: the new page unpeels in.
  useLayoutEffect(() => {
    if (prevTab.current === null) {
      prevTab.current = tab;
      return undefined;
    }
    if (prevTab.current === tab) return undefined;
    prevTab.current = tab;
    const el = ref.current;
    if (!el || prefersReducedMotion() || !el.animate) return undefined;
    const anim = el.animate(
      [
        { transform: PEEL_END, opacity: 0.1 },
        { transform: PEEL_REST, opacity: 1 },
      ],
      { duration: 650, easing: 'cubic-bezier(.22,.8,.24,1)' },
    );
    return () => anim.cancel();
  }, [tab]);

  const cls = 'paper' + (theme.paper === 'Ruled' ? ' ruled' : theme.paper === 'Dot grid' ? ' dots' : '');

  return (
    <main ref={ref} className={cls}>
      <div className="holes" />
      <div>{children}</div>
    </main>
  );
}
