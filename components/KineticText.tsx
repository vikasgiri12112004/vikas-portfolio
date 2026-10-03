"use client";

import { useMemo, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

type KineticTextProps = {
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
  loop?: boolean;
};

/**
 * Portfolio-native kinetic text accent.
 *
 * Reference idea used: staggered 3D character flip.
 * Rebuilt for Vikas's hero typography so it feels like motion-design language,
 * not a standalone copied text component.
 */
export function KineticText({
  children,
  className,
  delay = 0.15,
  duration = 3.6,
  loop = true,
}: KineticTextProps) {
  const characters = useMemo(() => children.split(""), [children]);
  const total = Math.max(characters.length - 1, 1);

  return (
    <span
      className={cn("inline-block whitespace-pre leading-none", className)}
      aria-label={children}
    >
      {characters.map((character, index) => {
        const normalized = index / total;
        const waveDelay = delay + Math.sin(normalized * Math.PI) * 0.42;

        return (
          <span
            key={`${character}-${index}`}
            aria-hidden="true"
            className="portfolio-kinetic-letter inline-block"
            style={
              {
                "--kinetic-duration": `${duration}s`,
                "--kinetic-delay": `${waveDelay}s`,
                "--kinetic-repeat": loop ? "infinite" : "1",
              } as CSSProperties
            }
          >
            {character === " " ? "\u00A0" : character}
          </span>
        );
      })}
    </span>
  );
}
