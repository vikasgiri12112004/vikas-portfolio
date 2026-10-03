"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

import { cn } from "@/lib/utils";

type AnimatedNumberProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  delay?: number;
};

/**
 * Portfolio-native count-up primitive.
 *
 * This keeps the useful interaction idea from the reference: numbers gently
 * animate once when they enter the viewport. Styling is intentionally minimal
 * so it inherits the portfolio design system instead of introducing a new UI.
 */
export function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
  delay = 0,
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const hasStarted = useRef(false);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 90,
    damping: 22,
    mass: 0.8,
  });

  useEffect(() => {
    if (!isInView || hasStarted.current) return;

    hasStarted.current = true;
    const timer = window.setTimeout(() => motionValue.set(value), delay);

    return () => window.clearTimeout(timer);
  }, [delay, isInView, motionValue, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setDisplayValue(latest);
    });
  }, [springValue]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
  );
}
