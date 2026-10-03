"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";

import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
}

export interface SpotlightNavbarProps {
  items?: NavItem[];
  className?: string;
  onItemClick?: (item: NavItem, index: number) => void;
  defaultActiveIndex?: number;
  trackSections?: boolean;
}

const defaultItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function SpotlightNavbar({
  items = defaultItems,
  className,
  onItemClick,
  defaultActiveIndex = 0,
  trackSections = true,
}: SpotlightNavbarProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const spotlightX = useRef(0);
  const ambienceX = useRef(0);
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const [hoverX, setHoverX] = useState<number | null>(null);

  const moveAmbienceToActive = (index = activeIndex) => {
    const nav = navRef.current;
    if (!nav) return;
    const activeItem = nav.querySelector<HTMLElement>(`[data-index="${index}"]`);
    if (!activeItem) return;
    const navRect = nav.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();
    const targetX = itemRect.left - navRect.left + itemRect.width / 2;

    animate(ambienceX.current, targetX, {
      type: "spring",
      stiffness: 220,
      damping: 24,
      onUpdate: (value) => {
        ambienceX.current = value;
        nav.style.setProperty("--ambience-x", `${value}px`);
      },
    });

    if (hoverX === null) {
      animate(spotlightX.current, targetX, {
        type: "spring",
        stiffness: 220,
        damping: 24,
        onUpdate: (value) => {
          spotlightX.current = value;
          nav.style.setProperty("--spotlight-x", `${value}px`);
        },
      });
    }
  };

  useEffect(() => {
    moveAmbienceToActive(activeIndex);
  }, [activeIndex]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const setInitialPosition = () => moveAmbienceToActive(activeIndex);
    setInitialPosition();
    const resizeObserver = new ResizeObserver(setInitialPosition);
    resizeObserver.observe(nav);

    const handleMouseMove = (event: MouseEvent) => {
      const rect = nav.getBoundingClientRect();
      const x = event.clientX - rect.left;
      setHoverX(x);
      spotlightX.current = x;
      nav.style.setProperty("--spotlight-x", `${x}px`);
    };

    const handleMouseLeave = () => {
      setHoverX(null);
      moveAmbienceToActive(activeIndex);
    };

    nav.addEventListener("mousemove", handleMouseMove);
    nav.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      resizeObserver.disconnect();
      nav.removeEventListener("mousemove", handleMouseMove);
      nav.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [activeIndex]);

  useEffect(() => {
    if (!trackSections) return;
    const sections = items
      .map((item, index) => ({ element: document.getElementById(item.href.replace("#", "")), index }))
      .filter((entry): entry is { element: HTMLElement; index: number } => Boolean(entry.element));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const match = sections.find(({ element }) => element === visible.target);
        if (match) setActiveIndex(match.index);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.05, 0.2, 0.4] },
    );

    sections.forEach(({ element }) => observer.observe(element));
    return () => observer.disconnect();
  }, [items, trackSections]);

  const handleItemClick = (event: React.MouseEvent<HTMLAnchorElement>, item: NavItem, index: number) => {
    setActiveIndex(index);
    onItemClick?.(item, index);
    if (!item.href.startsWith("#")) return;
    event.preventDefault();
    document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", item.href);
  };

  return (
    <div className={cn("fixed inset-x-0 top-4 z-50 flex justify-center px-4", className)}>
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="relative h-12 overflow-hidden border border-[#2a2118] bg-[#050403]/82 backdrop-blur-xl transition-all duration-300"
      >
        <ul className="relative z-10 flex h-full items-center gap-0 px-2">
          {items.map((item, index) => (
            <li key={item.href} className="relative flex h-full items-center justify-center">
              <a
                href={item.href}
                data-index={index}
                onClick={(event) => handleItemClick(event, item, index)}
                className={cn(
                  "px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60",
                  activeIndex === index ? "text-[#f7c76b]" : "text-[#8b7a63] hover:text-[#fff7ed]",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className="pointer-events-none absolute bottom-0 left-0 z-[1] h-full w-full opacity-0 transition-opacity duration-300"
          style={{
            opacity: hoverX !== null ? 1 : 0,
            background:
              "radial-gradient(120px circle at var(--spotlight-x) 100%, rgba(184,135,69,0.14) 0%, transparent 55%)",
          }}
        />

        <div
          className="pointer-events-none absolute bottom-0 left-0 z-[2] h-[2px] w-full"
          style={{
            background:
              "radial-gradient(72px circle at var(--ambience-x) 0%, rgba(184,135,69,1) 0%, transparent 100%)",
          }}
        />
      </nav>
    </div>
  );
}
