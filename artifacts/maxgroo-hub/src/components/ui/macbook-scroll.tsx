import { useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface MacbookScrollProps {
  title: ReactNode;
  badge?: ReactNode;
  src: string;
  showGradient?: boolean;
  className?: string;
}

export function MacbookScroll({
  title,
  badge,
  src,
  showGradient = true,
  className,
}: MacbookScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0.1, 0.7], [0.82, 1]);
  const rotateX = useTransform(scrollYProgress, [0.1, 0.7], [17, 0]);
  const translateY = useTransform(scrollYProgress, [0.1, 0.7], [100, 0]);
  const shadow = useTransform(
    scrollYProgress,
    [0.1, 0.7],
    ["0px 40px 80px rgba(0, 0, 0, 0.34)", "0px 18px 42px rgba(0, 0, 0, 0.28)"]
  );

  return (
    <section ref={containerRef} className={cn("relative h-[150vh]", className)}>
      {showGradient && (
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.16),transparent_45%),radial-gradient(circle_at_80%_30%,hsl(var(--accent)/0.14),transparent_40%),linear-gradient(180deg,hsl(var(--background))_0%,hsl(var(--secondary)/0.5)_100%)]" />
      )}

      <div className="sticky top-20 px-4 md:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-start justify-between gap-4">
            <h1 className="font-poppins text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
              {title}
            </h1>
            {badge ? <div className="mt-2 hidden md:block">{badge}</div> : null}
          </div>

          <motion.div
            style={{
              rotateX,
              y: translateY,
              scale,
              boxShadow: shadow,
              transformPerspective: 1200,
            }}
            className="origin-top"
          >
            <div className="mx-auto w-full max-w-5xl rounded-[2rem] border border-border/60 bg-zinc-900 p-2 md:p-3">
              <div className="rounded-[1.5rem] border border-zinc-700 bg-zinc-950 p-2 md:p-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.2rem] border border-zinc-800 bg-zinc-900">
                  {!imageError ? (
                    <img
                      src={src}
                      alt="Macbook screen preview"
                      className="h-full w-full object-cover object-top"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#1f2937,transparent_40%),radial-gradient(circle_at_75%_60%,#0f766e,transparent_35%),#020617] px-6 text-center">
                      <p className="font-poppins text-xl font-semibold text-zinc-100 md:text-3xl">
                        Product stories and event highlights, in motion.
                      </p>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent" />
                </div>
              </div>

              <div className="mx-auto mt-2 h-3 w-[90%] rounded-b-[2rem] bg-zinc-700 md:h-4" />
              <div className="mx-auto mt-1 h-2 w-[34%] rounded-b-full bg-zinc-600" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
