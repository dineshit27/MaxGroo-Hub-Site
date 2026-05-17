import * as React from "react";

import { cn } from "@/lib/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  repeat?: number;
  pauseOnHover?: boolean;
  applyMask?: boolean;
  durationSeconds?: number;
}

export default function Marquee({
  className,
  repeat = 4,
  pauseOnHover = false,
  applyMask = true,
  durationSeconds = 18,
  children,
  ...props
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex w-full overflow-hidden",
        applyMask &&
          "[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className,
      )}
      style={{ "--duration": `${durationSeconds}s` } as React.CSSProperties}
      {...props}
    >
      <div
        className={cn(
          "flex w-max shrink-0 items-center animate-marquee-left",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
      >
        {Array.from({ length: repeat }).map((_, index) => (
          <div key={`marquee-repeat-${index}`} className="flex items-center">
            {children}
          </div>
        ))}
      </div>
      <div
        className={cn(
          "flex w-max shrink-0 items-center animate-marquee-left",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
        aria-hidden="true"
      >
        {Array.from({ length: repeat }).map((_, index) => (
          <div key={`marquee-ghost-${index}`} className="flex items-center">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
