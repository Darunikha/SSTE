import { useEffect } from 'react';
import Lenis from 'lenis';

// Eases mouse-wheel / trackpad scrolling. Touch devices keep native scrolling.
export default function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.06, // lower = longer, softer glide
      wheelMultiplier: 0.7, // lower = less distance per wheel notch
      allowNestedScroll: true, // modal and mobile menu keep their own scroll
    });

    return () => lenis.destroy();
  }, []);
}
