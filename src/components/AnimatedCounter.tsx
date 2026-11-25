import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  durationMs = 1100,
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(target);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setHasAnimated(true);

        const start = performance.now();
        const from = Math.max(0, Math.floor(target * 0.25));

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          // Smooth cubic ease-out
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(from + (target - from) * eased);
          setDisplayValue(current);
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplayValue(target);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs, hasAnimated]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
