"use client";

import { TimelineContent } from "@/components/ui/timeline-animation";
import { useRef } from "react";

/**
 * AboutSection2 - Adapted for MaxGroo Hub branding.
 */
export default function AboutSection2() {
  const heroRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.3, // Reduced delay for better feel (was 1.5)
        duration: 0.7,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: 40,
      opacity: 0,
    },
  };

  const textVariants = {
    visible: (i: number) => ({
      filter: "blur(0px)",
      opacity: 1,
      transition: {
        delay: i * 0.3,
        duration: 0.7,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      opacity: 0,
    },
  };

  return (
    <section className="py-10 md:py-16 px-4 bg-[#0a0f1e] md:bg-[#08080f] flex items-center border-t border-white/5 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.05),transparent_70%)] md:hidden" />
      <div className="max-w-6xl mx-auto relative z-10" ref={heroRef}>
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Content */}
          <div className="flex-1">
            <TimelineContent
              as="h1"
              animationNum={0}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl !leading-[1.3] md:!leading-[1.1] font-semibold text-white mb-4 md:mb-8"
            >
              We are{" "}
              <TimelineContent
                as="span"
                animationNum={1}
                timelineRef={heroRef}
                customVariants={textVariants}
                className="text-violet-400 md:text-violet-600 border border-violet-500/50 md:border-2 md:border-violet-500 inline-block border-dashed md:border-dotted px-2 rounded-md bg-violet-500/10 md:bg-transparent md:xl:h-16"
              >
                rethinking
              </TimelineContent>{" "}
              digital innovation to be more impactful and always results-first. Our
              goal is to continually raise the bar and{" "}
              <TimelineContent
                as="span"
                animationNum={2}
                timelineRef={heroRef}
                customVariants={textVariants}
                className="text-cyan-400 md:text-cyan-600 border border-cyan-500/50 md:border-2 md:border-cyan-500 inline-block border-dashed md:border-dotted px-2 rounded-md bg-cyan-500/10 md:bg-transparent md:xl:h-16"
              >
                challenge
              </TimelineContent>{" "}
              how products could{" "}
              <TimelineContent
                as="span"
                animationNum={3}
                timelineRef={heroRef}
                customVariants={textVariants}
                className="text-indigo-400 md:text-indigo-600 border border-indigo-500/50 md:border-2 md:border-indigo-500 inline-block border-dashed md:border-dotted px-2 rounded-md bg-indigo-500/10 md:bg-transparent md:xl:h-16"
              >
                work for you.
              </TimelineContent>
            </TimelineContent>


          </div>
        </div>
      </div>
    </section>
  );
}
