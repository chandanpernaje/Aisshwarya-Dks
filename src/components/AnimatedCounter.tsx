import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  fallbackLabel: string;
}

export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  fallbackLabel,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<string>(fallbackLabel);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      setDisplayValue(fallbackLabel);
      return;
    }

    const duration = 1250;
    let animationFrameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth quintic ease-out
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * target);
      setDisplayValue(`${prefix}${current.toLocaleString('en-US')}${suffix}`);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(fallbackLabel);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, prefersReducedMotion, target, prefix, suffix, fallbackLabel]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
    </span>
  );
}
