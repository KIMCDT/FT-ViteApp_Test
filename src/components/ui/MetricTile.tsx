import { useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { cn } from '@/lib/cn';

interface MetricTileProps {
  label: string;
  value: number;
  unit?: string;
  prefix?: string;
  delta?: number;
  decimals?: number;
  className?: string;
}

export function MetricTile({ label, value, unit, prefix, delta, decimals = 0, className }: MetricTileProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = usePrefersReducedMotion();

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 90, damping: 22 });
  const display = useTransform(spring, (v) => {
    const n = Number.isFinite(v) ? v : 0;
    return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  });

  const [text, setText] = useState<string>('0');

  useEffect(() => {
    if (reduce) {
      setText(value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }));
      return;
    }
    if (inView) motionValue.set(value);
    const unsub = display.on('change', (v) => setText(String(v)));
    return () => unsub();
  }, [inView, motionValue, value, decimals, display, reduce]);

  return (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl border border-ink/10 dark:border-white/10 bg-paper dark:bg-night-soft p-5 shadow-card',
        className
      )}
    >
      <div className="flex items-baseline gap-1.5">
        {prefix && <span className="text-2xl font-semibold text-ink-soft dark:text-white/60">{prefix}</span>}
        <motion.span className="text-3xl font-semibold tracking-tight text-ink dark:text-white tabular-nums sm:text-4xl">
          {text}
        </motion.span>
        {unit && <span className="text-base font-medium text-ink-soft dark:text-white/60">{unit}</span>}
      </div>
      <p className="mt-2 text-sm text-ink-soft dark:text-white/70">{label}</p>
      {typeof delta === 'number' && (
        <p className={cn('mt-1 text-xs font-medium', delta >= 0 ? 'text-brand-deep dark:text-brand' : 'text-red-600 dark:text-red-400')}>
          {delta >= 0 ? '▲' : '▼'} {Math.abs(delta).toFixed(1)}% YoY
        </p>
      )}
    </div>
  );
}
