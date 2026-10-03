"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Clapperboard,
  Film,
  Layers,
  Sparkles,
  SquarePlay,
  WandSparkles,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

export interface VerseNavItem {
  label: string;
  icon: React.ReactNode;
  badge?: boolean;
  isTrigger?: boolean;
  onClick?: () => void;
}

export interface VerseCard {
  label: string;
  eyebrow?: string;
  description?: string;
  className?: string;
}

export interface PortfolioVerseCardsProps {
  navItems?: VerseNavItem[];
  cards?: VerseCard[];
  footerText?: string;
  onOpenChange?: (open: boolean) => void;
  onDeal?: (index: number) => void;
  className?: string;
}

const DEFAULT_NAV: VerseNavItem[] = [
  {
    label: "Work deck",
    icon: <Layers className="h-5 w-5" />,
    badge: true,
    isTrigger: true,
  },
  {
    label: "Shorts",
    icon: <SquarePlay className="h-5 w-5" />,
  },
  {
    label: "Motion",
    icon: <WandSparkles className="h-5 w-5" />,
  },
  {
    label: "AI Creative",
    icon: <Sparkles className="h-5 w-5" />,
  },
];

const DEFAULT_CARDS: VerseCard[] = [
  {
    label: "Retention Edit",
    eyebrow: "Short-form",
    description: "Caption animation, punch-ins and pacing for talking-head clips.",
    className: "bg-[#e9fbff]",
  },
  {
    label: "Onix.AI",
    eyebrow: "AI/SaaS Concept",
    description: "Product-style logo reveal and kinetic brand sequence.",
    className: "bg-[#f1f7ff]",
  },
  {
    label: "Match Cuts",
    eyebrow: "Motion Graphics",
    description: "Shape-led transitions with clean visual continuity.",
    className: "bg-[#fff4df]",
  },
  {
    label: "Thumbnail Set",
    eyebrow: "Design",
    description: "Cinematic packaging for long-form history and mystery content.",
    className: "bg-[#f0ffe6]",
  },
  {
    label: "Finishing Pass",
    eyebrow: "Post Production",
    description: "Color, sound design and export-ready polish.",
    className: "bg-[#f4edff]",
  },
];

function stackTransform(depth: number) {
  return { x: depth * 14, y: depth * 10, rotation: depth * 3.5, opacity: 1 };
}

function awayTransform(index: number) {
  const side = index % 2 === 0 ? -1 : 1;
  return { x: side * 460, y: -540, rotation: side * 34, opacity: 0 };
}

const CLOSED = { x: 0, y: 1000, rotation: 0, opacity: 1 };

export function PortfolioVerseCards({
  navItems = DEFAULT_NAV,
  cards = DEFAULT_CARDS,
  footerText = "Click the front card to flip through Vikas’s work.",
  onOpenChange,
  onDeal,
  className,
}: PortfolioVerseCardsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [dealt, setDealt] = useState(0);
  const [ready, setReady] = useState(false);

  const mountedRef = useRef(false);
  const prevOpenRef = useRef(open);
  const onOpenChangeRef = useRef(onOpenChange);
  const onDealRef = useRef(onDeal);

  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
    onDealRef.current = onDeal;
  }, [onOpenChange, onDeal]);

  const cardCount = cards.length;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cardEls = gsap.utils.toArray<HTMLElement>(
      root.querySelectorAll("[data-verse-card]"),
    );
    const closeEl = root.querySelector("[data-verse-close]");
    const footerEl = root.querySelector("[data-verse-footer]");

    const target = (index: number) => {
      if (!open) return CLOSED;
      if (index < dealt) return awayTransform(index);
      return stackTransform(index - dealt);
    };

    if (!mountedRef.current) {
      cardEls.forEach((el, index) => gsap.set(el, target(index)));
      if (closeEl) gsap.set(closeEl, { scale: 0 });
      if (footerEl) gsap.set(footerEl, { opacity: 0 });
      mountedRef.current = true;
      prevOpenRef.current = open;
      setReady(true);
      return;
    }

    const isToggle = prevOpenRef.current !== open;
    prevOpenRef.current = open;

    gsap.to(cardEls, {
      x: (index) => target(index).x,
      y: (index) => target(index).y,
      rotation: (index) => target(index).rotation,
      opacity: (index) => target(index).opacity,
      duration: isToggle ? 0.9 : 0.6,
      ease: isToggle ? "power4.inOut" : "power3.out",
      stagger: isToggle ? { amount: 0.3, from: open ? "start" : "end" } : 0,
      overwrite: "auto",
    });

    if (closeEl) {
      gsap.to(closeEl, {
        scale: open ? 1 : 0,
        duration: 0.4,
        delay: isToggle && open ? 0.5 : 0,
        ease: "back.out(1.7)",
        overwrite: "auto",
      });
    }

    if (footerEl) {
      gsap.to(footerEl, {
        opacity: open ? 1 : 0,
        duration: 0.4,
        overwrite: "auto",
      });
    }
  }, [open, dealt, cardCount]);

  const openDeck = () => {
    setDealt(0);
    setOpen(true);
    onOpenChangeRef.current?.(true);
  };

  const closeDeck = () => {
    setOpen(false);
    setDealt(0);
    onOpenChangeRef.current?.(false);
  };

  const toggle = () => (open ? closeDeck() : openDeck());

  const dealFront = (index: number) => {
    if (!open || index !== dealt || dealt >= cardCount) return;
    onDealRef.current?.(index);
    setDealt((current) => current + 1);
  };

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative flex min-h-[640px] w-full items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#071018] text-white",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(32,214,255,.18),transparent_34%),radial-gradient(circle_at_20%_80%,rgba(194,248,79,.10),transparent_30%)]" />

      <div className="relative z-10 flex flex-col items-center gap-8 text-center">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/75">
            Interactive work deck
          </p>
          <h3 className="mt-4 max-w-2xl text-5xl font-semibold tracking-[-0.06em] md:text-7xl">
            Flip through the kind of edits Vikas makes.
          </h3>
          <p className="mx-auto mt-5 max-w-xl text-white/55">
            A portfolio-focused card deck for selected capabilities, not a generic demo.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {navItems.map((item, index) => (
            <div
              key={`${item.label}-${index}`}
              role="button"
              tabIndex={0}
              aria-label={item.label}
              aria-expanded={item.isTrigger ? open : undefined}
              onClick={item.isTrigger ? toggle : item.onClick}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  if (item.isTrigger) toggle();
                  else item.onClick?.();
                }
              }}
              className="group relative flex cursor-pointer flex-col items-center gap-2.5"
            >
              <div className="relative flex h-[54px] w-[54px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-cyan-200 shadow-xl shadow-cyan-950/20 backdrop-blur transition group-hover:border-cyan-300/50 group-hover:text-white">
                {item.icon}
                {item.badge ? (
                  <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#c2f84f]" />
                ) : null}
              </div>
              <span className="translate-y-2.5 text-xs font-medium uppercase tracking-[0.16em] text-white/45 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{ pointerEvents: open ? "auto" : "none" }}
        className={cn("absolute inset-0 z-20", !ready && "invisible")}
      >
        <button
          type="button"
          data-verse-close
          onClick={closeDeck}
          aria-label="Close work deck"
          className="absolute left-1/2 top-[7%] z-[200] flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-white text-[#071018] shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <X className="h-5 w-5" />
        </button>

        {cards.map((card, index) => {
          const isFront = open && index === dealt;

          return (
            <div
              key={`${card.label}-${index}`}
              data-verse-card
              onClick={() => dealFront(index)}
              style={{
                zIndex: index < dealt ? 0 : 100 - (index - dealt),
                pointerEvents: isFront ? "auto" : "none",
                cursor: isFront ? "pointer" : "default",
              }}
              className={cn(
                "absolute left-1/2 top-1/2 flex h-[330px] w-[230px] -translate-x-1/2 -translate-y-1/2 select-none flex-col justify-between rounded-[1.4rem] p-5 text-left text-[#071018] shadow-[0_0_60px_10px_rgba(0,0,0,0.28)]",
                card.className,
              )}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-black/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black/50">
                  {card.eyebrow ?? "Portfolio"}
                </span>
                <Clapperboard className="h-5 w-5 text-black/35" />
              </div>

              <div>
                <h4 className="text-3xl font-semibold tracking-[-0.06em]">
                  {card.label}
                </h4>
                {card.description ? (
                  <p className="mt-3 text-sm leading-6 text-black/58">
                    {card.description}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-black/40">
                <span>Vikas Giri</span>
                <Film className="h-4 w-4" />
              </div>
            </div>
          );
        })}

        <div
          data-verse-footer
          className="absolute bottom-[7%] left-1/2 z-[200] w-[min(90vw,520px)] -translate-x-1/2 text-center text-sm font-medium tracking-tight text-white/55"
        >
          {dealt >= cardCount
            ? "That’s the whole deck — close to reset."
            : footerText}
        </div>
      </div>
    </div>
  );
}

export default PortfolioVerseCards;
