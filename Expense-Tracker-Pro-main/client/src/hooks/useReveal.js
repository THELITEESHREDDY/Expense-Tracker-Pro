import { useEffect, useRef, useState } from "react";

// Lightweight scroll-reveal hook: adds an "in-view" flag once the element
// crosses the viewport threshold. Respects prefers-reduced-motion by
// revealing immediately instead of animating.
export function useReveal(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const thresholdRef = useRef(options);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, ...thresholdRef.current }
    );

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, inView];
}
