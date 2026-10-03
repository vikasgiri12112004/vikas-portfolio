"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import React, { useRef } from "react";
import ReactLenis from "lenis/react";

import { cn } from "@/lib/utils";

type CharacterProps = {
  char: string;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
};

type IconCharacterProps = {
  src: string;
  alt: string;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
};

type ScrollStackAnimationProps = {
  text?: string;
  eyebrow?: string;
  integrationText?: string;
  icons?: Array<{ src: string; alt: string }>;
  className?: string;
  useLenisRoot?: boolean;
};

const DEFAULT_ICONS = [
  { src: "/mac/Discord.png", alt: "Discord" },
  { src: "/mac/figma.png", alt: "Figma" },
  { src: "/mac/Framer.png", alt: "Framer" },
  { src: "/mac/Github.png", alt: "GitHub" },
  { src: "/mac/Monog.png", alt: "MongoDB" },
  { src: "/mac/notion.png", alt: "Notion" },
  { src: "/mac/Pieces.png", alt: "Pieces" },
  { src: "/mac/Postman.png", alt: "Postman" },
  { src: "/mac/vsCode.png", alt: "VS Code" },
];

const CharacterV1 = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
}: CharacterProps) => {
  const isSpace = char === " ";
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0],
  );
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0],
  );

  return (
    <motion.span
      aria-hidden
      className={cn("inline-block text-orange-500", isSpace && "w-4")}
      style={{ x, rotateX }}
    >
      {isSpace ? "\u00A0" : char}
    </motion.span>
  );
};

const CharacterV2 = ({
  src,
  alt,
  index,
  centerIndex,
  scrollYProgress,
}: IconCharacterProps) => {
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0],
  );
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);
  const y = useTransform(
    scrollYProgress,
    [0, 0.5],
    [Math.abs(distanceFromCenter) * 50, 0],
  );

  return (
    <motion.img
      src={src}
      alt={alt}
      draggable={false}
      className="inline-block h-14 w-14 select-none object-contain md:h-20 md:w-20"
      style={{ x, scale, y, transformOrigin: "center" }}
    />
  );
};

const CharacterV3 = ({
  src,
  alt,
  index,
  centerIndex,
  scrollYProgress,
}: IconCharacterProps) => {
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 90, 0],
  );
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.5],
    [distanceFromCenter * 50, 0],
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.5],
    [-Math.abs(distanceFromCenter) * 20, 0],
  );
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);

  return (
    <motion.img
      src={src}
      alt={alt}
      draggable={false}
      className="inline-block h-14 w-14 select-none object-contain md:h-20 md:w-20"
      style={{ x, rotate, y, scale, transformOrigin: "center" }}
    />
  );
};

const Bracket = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 27 78"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M26.52 77.21h-5.75c-6.83 0-12.38-5.56-12.38-12.38V48.38C8.39 43.76 4.63 40 .01 40v-4c4.62 0 8.38-3.76 8.38-8.38V12.4C8.38 5.56 13.94 0 20.77 0h5.75v4h-5.75c-4.62 0-8.38 3.76-8.38 8.38V27.6c0 4.34-2.25 8.17-5.64 10.38 3.39 2.21 5.64 6.04 5.64 10.38v16.45c0 4.62 3.76 8.38 8.38 8.38h5.75v4.02Z"
      />
    </svg>
  );
};

const ScrollStackAnimationContent = ({
  text = "see more from vikas",
  eyebrow = "Scroll to see more",
  integrationText = "integrate with your favorite tech stack",
  icons = DEFAULT_ICONS,
  className,
}: Omit<ScrollStackAnimationProps, "useLenisRoot">) => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const targetRef2 = useRef<HTMLDivElement | null>(null);
  const targetRef3 = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({ target: targetRef });
  const { scrollYProgress: scrollYProgress2 } = useScroll({
    target: targetRef2,
  });
  const { scrollYProgress: scrollYProgress3 } = useScroll({
    target: targetRef3,
  });

  const characters = text.split("");
  const centerIndex = Math.floor(characters.length / 2);
  const iconCenterIndex = Math.floor(icons.length / 2);

  return (
    <main className={cn("w-full bg-white", className)}>
      <div className="absolute left-1/2 top-22 z-10 grid -translate-x-1/2 content-start justify-items-center gap-6 text-center text-black">
        <span className="relative max-w-[12ch] text-xs uppercase leading-tight opacity-40 after:absolute after:left-1/2 after:top-full after:h-16 after:w-px after:bg-gradient-to-b after:from-[#f5f4f3] after:to-black after:content-['']">
          {eyebrow}
        </span>
      </div>

      <section
        ref={targetRef}
        className="relative box-border flex h-[210vh] items-center justify-center gap-[2vw] overflow-hidden bg-[#f5f4f3] p-[2vw]"
      >
        <h2
          className="font-geist w-full max-w-4xl text-center text-5xl font-bold uppercase tracking-tighter text-black md:text-6xl"
          style={{ perspective: "500px" }}
          aria-label={text}
        >
          {characters.map((char, index) => (
            <CharacterV1
              key={`${char}-${index}`}
              char={char}
              index={index}
              centerIndex={centerIndex}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </h2>
      </section>

      <section
        ref={targetRef2}
        className="relative -mt-[100vh] box-border flex h-[210vh] flex-col items-center justify-center gap-[2vw] overflow-hidden bg-[#f5f4f3] p-[2vw]"
      >
        <p className="font-geist flex items-center justify-center gap-3 text-center text-xl font-medium tracking-tight text-black md:text-2xl">
          <Bracket className="h-12 text-black" />
          <span>{integrationText}</span>
          <Bracket className="h-12 scale-x-[-1] text-black" />
        </p>

        <div className="font-geist flex w-full max-w-4xl flex-wrap items-center justify-center gap-3 text-center text-6xl font-bold uppercase tracking-tighter text-black md:gap-5">
          {icons.map((icon, index) => (
            <CharacterV2
              key={`${icon.src}-${index}`}
              src={icon.src}
              alt={icon.alt}
              index={index}
              centerIndex={iconCenterIndex}
              scrollYProgress={scrollYProgress2}
            />
          ))}
        </div>
      </section>

      <section
        ref={targetRef3}
        className="relative -mt-[95vh] box-border flex h-[210vh] flex-col items-center justify-center gap-[2vw] overflow-hidden bg-[#f5f4f3] p-[2vw]"
      >
        <p className="font-geist flex items-center justify-center gap-3 text-center text-xl font-medium tracking-tight text-black md:text-2xl">
          <Bracket className="h-12 text-black" />
          <span>{integrationText}</span>
          <Bracket className="h-12 scale-x-[-1] text-black" />
        </p>

        <div
          className="font-geist flex w-full max-w-4xl flex-wrap items-center justify-center gap-3 text-center text-6xl font-bold uppercase tracking-tighter text-black md:gap-5"
          style={{ perspective: "500px" }}
        >
          {icons.map((icon, index) => (
            <CharacterV3
              key={`${icon.src}-${index}`}
              src={icon.src}
              alt={icon.alt}
              index={index}
              centerIndex={iconCenterIndex}
              scrollYProgress={scrollYProgress3}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

const ScrollStackAnimation = ({
  useLenisRoot = true,
  ...props
}: ScrollStackAnimationProps) => {
  if (!useLenisRoot) return <ScrollStackAnimationContent {...props} />;

  return (
    <ReactLenis root>
      <ScrollStackAnimationContent {...props} />
    </ReactLenis>
  );
};

export {
  Bracket,
  CharacterV1,
  CharacterV2,
  CharacterV3,
  ScrollStackAnimation,
};
