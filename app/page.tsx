"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { AnimatedNumber } from "@/components/AnimatedNumber";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FrameLink } from "@/components/FrameLink";
import { SpotlightNavbar } from "@/components/SpotlightNavbar";

const work = [
  {
    tag: "Showreel",
    title: "Showreel — 2026",
    text: "A 59-second edit covering kinetic typography, brand promo, match cuts, grading and sound design.",
    proof: "59 seconds",
    poster: "/media/poster-showreel.jpg",
    video: "/media/showreel-720.mp4",
    kind: "video",
  },
  {
    tag: "Short Form",
    title: "Retention Edit — Caption Animation",
    text: "Before/after talking-head cut with animated captions, punch-ins and emphasis timing.",
    proof: "Retention edit",
    poster: "/media/poster-captions.jpg",
    video: "/media/clip-captions.mp4",
    kind: "video",
  },
  {
    tag: "AI Creative",
    title: "Onix.AI — Brand Sequence",
    text: "Self-initiated AI/SaaS concept piece with logo reveal and product-style motion language.",
    proof: "Spec concept",
    poster: "/media/poster-titles.jpg",
    video: "/media/clip-titles.mp4",
    kind: "video",
  },
  {
    tag: "Motion Graphics",
    title: "Match Cut Sequence",
    text: "Shape-led transitions and motion continuity across unrelated subjects.",
    proof: "Transition craft",
    poster: "/media/poster-matchcut.jpg",
    video: "/media/clip-matchcut.mp4",
    kind: "video",
  },
  {
    tag: "Post Production",
    title: "Finishing — Colour, Cuts & Sound",
    text: "Grading curves, cut density and layered sound design shown at the craft level.",
    proof: "Finishing pass",
    poster: "/media/poster-craft.jpg",
    video: "/media/clip-craft.mp4",
    kind: "video",
  },
  {
    tag: "Design",
    title: "History & Mystery Thumbnails",
    text: "Cinematic thumbnail work for a long-form history, mystery and mythology storytelling channel.",
    proof: "Client unnamed",
    poster: "/work/nine-unknown-men.webp",
    gallery: ["/work/vetal.webp", "/work/evil-family.webp", "/work/alexander.webp"],
    kind: "image",
  },
  {
    tag: "Design",
    title: "Vertical Series Covers",
    text: "Portrait cover art for episodic short-form series, built for vertical feeds and small screens.",
    proof: "Series covers",
    poster: "/work/not-alone.webp",
    gallery: ["/work/im-god.webp"],
    kind: "image",
  },
];

const services = [
  ["Short-form editing", "Reels, Shorts, TikTok and social-first cuts focused on pacing and clarity."],
  ["Long-form editing", "YouTube, podcasts, interviews and educational content with clean structure."],
  ["Motion graphics", "Kinetic typography, animated graphics, transitions and visual emphasis."],
  ["Content repurposing", "Turn long-form footage into multiple short-form assets for multiple platforms."],
  ["Post production", "Colour grading, sound design, finishing and export-ready delivery."],
  ["Design support", "Thumbnail design and vertical cover art for stronger packaging."],
];

const process = [
  {
    step: "01",
    title: "The brief",
    text: "Goal, platform, format and deadline. Raw files can arrive as they are.",
  },
  {
    step: "02",
    title: "The edit",
    text: "Structure, pacing and captions first. Polish after the cut starts working.",
  },
  {
    step: "03",
    title: "The handoff",
    text: "Graded, sound-designed and exported to the correct specs for posting.",
  },
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-[#b88745]">
      {children}
    </p>
  );
}

function MediaBlock({ item, priority = false }: { item: (typeof work)[number]; priority?: boolean }) {
  return (
    <div className="relative overflow-hidden border border-[#2a2118] bg-[#080604]">
      {item.kind === "video" ? (
        <video
          className="aspect-[16/10] h-full w-full object-cover grayscale-[0.08] transition duration-700 group-hover:scale-[1.025] group-hover:grayscale-0"
          src={item.video}
          poster={item.poster}
          muted
          loop
          playsInline
          preload={priority ? "auto" : "metadata"}
          autoPlay
          aria-label={`${item.title} video preview`}
        />
      ) : (
        <img
          src={item.poster}
          alt={`${item.title} preview`}
          loading={priority ? "eager" : "lazy"}
          className="aspect-[16/10] h-full w-full object-cover grayscale-[0.08] transition duration-700 group-hover:scale-[1.025] group-hover:grayscale-0"
        />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_58%,rgba(5,4,3,.78))]" />
    </div>
  );
}

function WorkRow({ item, index }: { item: (typeof work)[number]; index: number }) {
  const reverse = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className="group border-t border-[#2a2118] py-10 md:py-14"
    >
      <div className={`grid gap-8 md:grid-cols-[1.15fr_.85fr] md:items-center ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
        <MediaBlock item={item} />
        <div className="max-w-xl">
          <div className="mb-6 flex items-center justify-between gap-6 text-[11px] uppercase tracking-[0.24em] text-[#8b7a63]">
            <span>{item.tag}</span>
            <span>{String(index + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="text-3xl font-medium leading-[0.98] tracking-[-0.055em] text-[#fff7ed] md:text-5xl">
            {item.title}
          </h3>
          <p className="mt-5 text-base leading-8 text-[#b8a890]">{item.text}</p>
          <p className="mt-7 text-[11px] uppercase tracking-[0.24em] text-[#b88745]">{item.proof}</p>

          {"gallery" in item && item.gallery ? (
            <div className="mt-7 grid grid-cols-3 gap-2">
              {item.gallery.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt={`${item.title} gallery item`}
                  loading="lazy"
                  className="aspect-[16/10] w-full border border-[#2a2118] object-cover"
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#050403] text-[#fff7ed]">
      <SpotlightNavbar />

      <motion.div
        className="fixed left-0 top-0 z-50 h-px origin-left bg-[#b88745]"
        style={{ scaleX: useScroll().scrollYProgress }}
      />

      <section
        id="home"
        ref={heroRef}
        className="relative min-h-[100svh] px-5 pb-16 pt-28 md:px-10 md:pt-32"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(184,135,69,.16),transparent_30%)]" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
          <motion.div style={{ y: titleY }} className="relative z-10 pb-2 lg:pb-16">
            <Reveal>
              <p className="mb-7 text-[11px] uppercase tracking-[0.34em] text-[#b88745]">
                Vikas Giri — Video Editor / Motion Designer / AI Creative
              </p>
              <h1 className="max-w-5xl text-[clamp(4.2rem,12vw,10.5rem)] font-medium leading-[0.78] tracking-[-0.095em] text-[#fff7ed]">
                Editing that makes people stop scrolling.
              </h1>
              <div className="mt-9 max-w-xl border-l border-[#b88745] pl-5">
                <p className="text-lg leading-8 text-[#c8b89d]">
                  Short-form, long-form, motion graphics and AI-assisted creative for creators, brands and businesses that publish with intent.
                </p>
              </div>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <FrameLink href="#work">View work</FrameLink>
                <FrameLink href="#contact" variant="ghost">Start project</FrameLink>
              </div>
            </Reveal>
          </motion.div>

          <motion.div style={{ y: mediaY }} className="relative">
            <Reveal>
              <div className="group relative">
                <div className="mb-4 flex items-end justify-between gap-6 text-[11px] uppercase tracking-[0.24em] text-[#8b7a63]">
                  <span>Showreel / 2026</span>
                  <span>00:59</span>
                </div>
                <MediaBlock item={work[0]} priority />
                <div className="mt-5 grid grid-cols-3 border-y border-[#2a2118] py-4 text-center">
                  <div>
                    <p className="text-3xl font-medium tracking-[-0.05em]"><AnimatedNumber value={59} suffix="s" /></p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#8b7a63]">Showreel</p>
                  </div>
                  <div className="border-x border-[#2a2118]">
                    <p className="text-3xl font-medium tracking-[-0.05em]"><AnimatedNumber value={6} /></p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#8b7a63]">Services</p>
                  </div>
                  <div>
                    <p className="text-3xl font-medium tracking-[-0.05em]"><AnimatedNumber value={3} /></p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#8b7a63]">Formats</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </motion.div>
        </div>
      </section>

      <section id="about" className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 border-t border-[#2a2118] pt-12 md:grid-cols-[0.62fr_1.38fr]">
          <Reveal>
            <SectionLabel>Why Vikas</SectionLabel>
          </Reveal>
          <Reveal>
            <h2 className="max-w-5xl text-4xl font-medium leading-[0.98] tracking-[-0.06em] md:text-7xl">
              Story first. Motion only when it earns the frame.
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-[1fr_.85fr]">
              <p className="text-xl leading-9 text-[#c8b89d]">
                Vikas turns raw footage and ideas into content that is clear, engaging and built for modern platforms. The work sits across editing, motion graphics and AI-assisted creative — one production mind from structure to final export.
              </p>
              <div className="space-y-5 text-sm uppercase tracking-[0.18em] text-[#8b7a63]">
                <p className="border-t border-[#2a2118] pt-4">Retention focused</p>
                <p className="border-t border-[#2a2118] pt-4">Intentional motion</p>
                <p className="border-t border-[#2a2118] pt-4">Clean handoff</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl border-t border-[#2a2118] pt-12">
          <Reveal className="mb-14 grid gap-8 md:grid-cols-[.62fr_1.38fr]">
            <SectionLabel>Services</SectionLabel>
            <h2 className="max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.06em] md:text-7xl">
              What Vikas can take off your plate.
            </h2>
          </Reveal>
          <div className="grid border-t border-[#2a2118] md:grid-cols-2">
            {services.map(([title, text], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.56, delay: index * 0.035 }}
                className="grid gap-6 border-b border-[#2a2118] py-7 md:grid-cols-[80px_1fr] md:pr-10"
              >
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#8b7a63]">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">{title}</h3>
                  <p className="mt-3 max-w-xl leading-7 text-[#a9977d]">{text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-8 grid gap-8 border-t border-[#2a2118] pt-12 md:grid-cols-[0.62fr_1.38fr] md:items-end">
            <SectionLabel>Selected work</SectionLabel>
            <div>
              <h2 className="max-w-4xl text-5xl font-medium leading-[0.95] tracking-[-0.075em] md:text-8xl">The work speaks first.</h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#a9977d]">
                A curated set of editing, motion, AI creative and design proof — chosen to show the kind of recurring content Vikas can support.
              </p>
            </div>
          </Reveal>
          <div>
            {work.map((item, index) => <WorkRow key={item.title} item={item} index={index} />)}
          </div>
        </div>
      </section>

      <section id="process" className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl border-t border-[#2a2118] pt-12">
          <Reveal className="grid gap-8 md:grid-cols-[.62fr_1.38fr]">
            <SectionLabel>Process</SectionLabel>
            <h2 className="max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.06em] md:text-7xl">Three steps. No friction.</h2>
          </Reveal>
          <div className="mt-12 border-t border-[#2a2118]">
            {process.map((item) => (
              <Reveal key={item.step} className="grid gap-6 border-b border-[#2a2118] py-8 md:grid-cols-[160px_.55fr_1fr] md:items-baseline">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#8b7a63]">Step {item.step}</span>
                <h3 className="text-3xl font-medium tracking-[-0.055em]">{item.title}</h3>
                <p className="max-w-2xl leading-8 text-[#a9977d]">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 pb-8 pt-20 md:px-10 md:pt-28">
        <div className="mx-auto grid max-w-7xl gap-10 border-t border-[#2a2118] pt-12 md:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-between gap-12">
              <div>
                <SectionLabel>Contact</SectionLabel>
                <h2 className="mt-5 max-w-xl text-5xl font-medium leading-[0.98] tracking-[-0.07em] md:text-7xl">
                  Have a project in mind?
                </h2>
                <p className="mt-7 max-w-md text-lg leading-8 text-[#a9977d]">
                  Tell me what you're working on. Share the format, deadline and what you need delivered — I'll reply with the next step.
                </p>
              </div>

              <div className="space-y-0 text-sm">
                <a className="flex items-center justify-between border-t border-[#2a2118] py-4 text-[#c8b89d] transition hover:text-[#f7c76b]" href="mailto:whosvikas@gmail.com">
                  <span className="uppercase tracking-[0.18em] text-[#8b7a63]">Email</span>
                  <span>whosvikas@gmail.com</span>
                </a>
                <a className="flex items-center justify-between border-t border-[#2a2118] py-4 text-[#c8b89d] transition hover:text-[#f7c76b]" href="https://www.instagram.com/viktales.ig/" target="_blank" rel="noreferrer">
                  <span className="uppercase tracking-[0.18em] text-[#8b7a63]">Instagram</span>
                  <span>@viktales.ig</span>
                </a>
                <a className="flex items-center justify-between border-t border-[#2a2118] py-4 text-[#c8b89d] transition hover:text-[#f7c76b]" href="https://www.linkedin.com/in/vikas-giri-b40852333" target="_blank" rel="noreferrer">
                  <span className="uppercase tracking-[0.18em] text-[#8b7a63]">LinkedIn</span>
                  <span>/in/vikas-giri</span>
                </a>
                <div className="flex items-center justify-between border-y border-[#2a2118] py-4 text-[#c8b89d]">
                  <span className="uppercase tracking-[0.18em] text-[#8b7a63]">Based in</span>
                  <span>Kanpur, India · Remote worldwide</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
