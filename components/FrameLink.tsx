import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type FrameLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
};

export function FrameLink({
  href,
  children,
  className,
  variant = "primary",
  external,
  ...props
}: FrameLinkProps) {
  const isExternal = external ?? (/^https?:\/\//.test(href) || href.startsWith("mailto:"));

  const content = (
    <>
      <span className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-[#b88745] transition-transform duration-300 group-hover:scale-x-100" />
      <span className="absolute bottom-0 right-0 h-px w-full origin-right scale-x-0 bg-[#b88745] transition-transform duration-300 group-hover:scale-x-100" />
      <span className="relative z-10 flex items-center justify-center gap-3">
        <span>{children}</span>
        <span className="text-current/55 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-current">→</span>
      </span>
    </>
  );

  const classes = cn(
    "group relative inline-flex items-center justify-center px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] transition duration-300",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#b88745] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050403]",
    variant === "primary"
      ? "bg-[#b88745] text-[#090604] hover:bg-[#f7c76b]"
      : "border border-[#2a2118] text-[#fff7ed] hover:border-[#b88745] hover:text-[#f7c76b]",
    className,
  );

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
