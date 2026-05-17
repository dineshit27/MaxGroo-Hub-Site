import * as React from "react";
import { Link } from "react-router-dom";

import Marquee from "@/animata/container/marquee";
import { cn } from "@/lib/utils";

interface AnnouncementRibbonProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Content to scroll in the ribbon. Accepts any React node.
   * Defaults to the shadcn registry announcement.
   */
  message?: React.ReactNode;

  /**
   * Label shown in the static left badge. Pass `null` to hide it.
   * @default "NEW"
   */
  badge?: string | null;

  /**
   * Text for the right-side CTA link. Pass `null` to hide it.
   * @default "Learn more"
   */
  ctaText?: string | null;

  /**
   * URL for the CTA link.
   * @default "/docs/changelog/2026-04"
   */
  ctaHref?: string;

  /**
   * Number of times the message is repeated to fill the track.
   * @default 5
   */
  repeat?: number;

  /**
   * Pause scrolling when the user hovers over the ribbon.
   * @default true
   */
  pauseOnHover?: boolean;

  /**
   * Duration for one marquee loop in seconds.
   * @default 18
   */
  durationSeconds?: number;
}

function DefaultMessage() {
  return (
      <span>
      <span className="whitespace-nowrap px-12 font-light text-white">
        shadcn registry is live
      </span>
      <span className="text-white">&middot;</span>
    </span>
  );
}

export default function AnnouncementRibbon({
  message,
  badge = "NEW",
  ctaText = "Learn more",
  ctaHref = "/docs/changelog/2026-04",
  repeat = 5,
  pauseOnHover = true,
  durationSeconds = 18,
  className,
  ...props
}: AnnouncementRibbonProps) {
  const content = message ?? <DefaultMessage />;

  return (
    <div
      className={cn(
        "relative flex h-11 w-full items-center overflow-hidden",
        "bg-[#2563eb]",
        "border-b border-black/8",
        className,
      )}
      {...props}
    >
      {badge && (
        <div className="relative z-30 flex shrink-0 items-center self-stretch border-r border-black/8 bg-[#2563eb] px-4">
          <span className="rounded-full bg-black/10 px-2.5 py-px font-mono text-[10px] font-semibold uppercase tracking-widest text-white">
            {badge}
          </span>
        </div>
      )}

      <div className="flex-1 overflow-hidden">
        <Marquee
          repeat={repeat}
          pauseOnHover={pauseOnHover}
          applyMask={false}
          durationSeconds={durationSeconds}
        >
          {content}
        </Marquee>
      </div>

      {ctaText && ctaHref && (
        <Link
          to={ctaHref}
          className="group/cta relative z-30 flex shrink-0 items-center gap-1.5 self-stretch border-l border-black/10 bg-white px-4 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#1d4ed8] transition-colors hover:text-[#1e40af]"
        >
          {ctaText}
          <svg
            className="h-3 w-3 transition-transform group-hover/cta:translate-x-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
            role="presentation"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      )}
    </div>
  );
}
