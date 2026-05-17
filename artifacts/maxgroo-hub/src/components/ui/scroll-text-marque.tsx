"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ScrollBaseAnimationProps = {
  children: ReactNode;
  delay?: number;
  baseVelocity?: number;
  clasname?: string;
  className?: string;
};

export default function ScrollBaseAnimation({
  children,
  delay = 0,
  baseVelocity = 3,
  clasname,
  className,
}: ScrollBaseAnimationProps) {
  const speed = Math.max(Math.abs(baseVelocity), 1);
  const duration = Math.max(24, 72 / speed);
  const directionClass = baseVelocity < 0 ? "animate-marquee-left" : "animate-marquee-right";

  const content = Array.from({ length: 8 }).map((_, idx) => (
    <span key={idx} className="mx-6 inline-block">
      {children}
    </span>
  ));

  return (
    <div className="relative flex w-full overflow-hidden whitespace-nowrap">
      <div
        className={cn(
          "flex min-w-full shrink-0 items-center",
          directionClass,
          clasname,
          className,
        )}
        style={{
          animationDuration: `${duration}s`,
          animationDelay: `${delay}ms`,
        }}
      >
        {content}
      </div>
      <div
        className={cn(
          "flex min-w-full shrink-0 items-center",
          directionClass,
          clasname,
          className,
        )}
        style={{
          animationDuration: `${duration}s`,
          animationDelay: `${delay}ms`,
        }}
        aria-hidden="true"
      >
        {content}
      </div>
    </div>
  );
}
