import * as React from "react";

import { cn } from "@/lib/utils";

type RippleProps = React.HTMLAttributes<HTMLDivElement> & {
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
  duration?: number;
  delayStep?: number;
  ringWidth?: number;
  iterations?: number | "infinite";
  startDelay?: number;
};

export function Ripple({
  className,
  mainCircleSize = 220,
  mainCircleOpacity = 0.24,
  numCircles = 8,
  duration = 7,
  delayStep = 0.45,
  ringWidth = 1,
  iterations = "infinite",
  startDelay = 0,
  ...props
}: RippleProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0", className)}
      aria-hidden="true"
      {...props}
    >
      <style>
        {`@keyframes magic-ripple {
            0% {
              transform: translate(-50%, -50%) scale(0.85);
              opacity: 0;
            }
            30% {
              opacity: 1;
            }
            100% {
              transform: translate(-50%, -50%) scale(1.45);
              opacity: 0;
            }
          }`}
      </style>

      {Array.from({ length: numCircles }).map((_, index) => {
        const size = mainCircleSize + index * 85;
        const opacity = Math.max(mainCircleOpacity - index * 0.02, 0.06);

        return (
          <div
            // Delay each ring so waves continuously cascade from the center.
            key={`ripple-${size}`}
            className="absolute top-1/2 left-1/2 rounded-full border"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              borderColor: "currentColor",
              borderWidth: `${ringWidth}px`,
              opacity,
              animation: `magic-ripple ${duration}s cubic-bezier(0.2, 0.65, 0.2, 1) ${startDelay + index * delayStep}s ${iterations}`,
            }}
          />
        );
      })}
    </div>
  );
}
