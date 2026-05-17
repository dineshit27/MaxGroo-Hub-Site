import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { MessageCircleMore, Sparkles } from "lucide-react";
import CultureValues from "@/components/ui/culture-values";
import FounderWordsSection from "@/components/ui/founder-words";
import CTAWithVerticalMarquee from "@/components/ui/cta-with-text-marquee";
import { AboutWhyUs } from "@/components/ui/about-whyus";
import { AboutMission } from "@/components/ui/about-mission";
import { AboutCoreValues } from "@/components/ui/about-core-values";

const HERO_LINES = ["Shaping tomorrow", "with vision and action"];

function FadeIn({
  children,
  delay = 0,
  duration = 1000,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), delay);
    return () => window.clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-opacity ${visible ? "opacity-100" : "opacity-0"} ${className}`}
      style={{ transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
}

function AnimatedHeading() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setAnimate(true), 200);
    return () => window.clearTimeout(timer);
  }, []);

  const charDelay = 30;

  return (
    <h1
      data-toc
      data-toc-depth="1"
      data-toc-title="About"
      className="mb-4 text-4xl font-normal leading-[0.96] text-white md:text-5xl lg:text-6xl xl:text-7xl"
      style={{ letterSpacing: "-0.04em" }}
      aria-label={HERO_LINES.join("\n")}
    >
      {HERO_LINES.map((line, lineIndex) => (
        <span key={line} className="block">
          {Array.from(line).map((character, charIndex) => {
            const delay = (lineIndex * line.length * charDelay) + (charIndex * charDelay);

            return (
              <span
                key={`${lineIndex}-${charIndex}-${character}`}
                className="inline-block"
                aria-hidden="true"
                style={{
                  opacity: animate ? 1 : 0,
                  transform: animate ? "translateX(0)" : "translateX(-18px)",
                  transitionProperty: "opacity, transform",
                  transitionDuration: "500ms",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: `${delay}ms`,
                }}
              >
                {character === " " ? "\u00A0" : character}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

export default function About() {
  return (
    <div className="w-full overflow-hidden">
      <section className="relative min-h-[100svh] overflow-hidden bg-black text-white">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="relative z-10 flex min-h-[100svh] flex-col px-6 pt-6 md:px-12 lg:px-16">
          <div className="flex-[0.85]" />

          <div className="flex flex-1 flex-col justify-end pb-12 lg:pb-16">
            <div className="grid gap-10 lg:grid-cols-1 lg:items-end">
              <div className="max-w-4xl">
                <AnimatedHeading />

                <FadeIn delay={800} duration={1000}>
                  <p className="mb-5 max-w-2xl text-base text-gray-300 md:text-lg">
                    We back visionaries and craft ventures that define what comes next.
                  </p>
                </FadeIn>

                <FadeIn delay={1200} duration={1000}>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3 font-medium text-black transition-colors hover:bg-gray-100"
                    >
                      Start a Chat
                      <MessageCircleMore className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/services"
                      className="group inline-flex items-center gap-2 liquid-glass rounded-lg border border-white/20 px-8 py-3 font-medium text-white transition-colors hover:bg-white hover:text-black"
                    >
                      Explore Now
                      <Sparkles className="h-4 w-4 transition-transform group-hover:scale-110" />
                    </Link>
                  </div>
                </FadeIn>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Founder's Words */}
      <FounderWordsSection />

      {/* Mission & Vision */}
      <AboutMission />

      {/* Build for Modern Teams (Core Values) */}
      <AboutCoreValues />

      {/* Why Choose Us */}
      <AboutWhyUs />

      {/* Culture & Values */}
      <CultureValues />

      {/* CTA — Get Started */}
      <CTAWithVerticalMarquee />
    </div>
  );
}
