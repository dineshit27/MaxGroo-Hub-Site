import { Code2, Smartphone, Paintbrush, BrainCircuit, PenTool, TrendingUp, Video, Zap, FileText, Calendar } from "lucide-react";
import { BentoGrid } from "@/components/BentoGrid";
import { Card3D } from "@/components/Card3D";
import { AppleCardsCarouselDemo } from "@/components/AppleCardsCarouselDemo";
import { getCardColor } from "@/utils/colorSystem";
import Animationone from "@/components/ui/animation-one";
import TestimonialsDualScroll from "@/components/TestimonialsDualScroll";
import BlogPostCardDemo from "@/components/ui/card-18-demo";
import Features7 from "@/components/ui/features-7";
import ProfessionalServices from "@/components/ui/professional-services";
import { SectionBadge } from "@/components/ui/section-badge";
import CountUp from "@/components/ui/count-up";
import SmokeTextReveal from "@/components/ui/smoke-text-reveal";
import { SlideArrowLink } from "@/components/ui/slide-arrow-button";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="h-full w-full overflow-x-hidden">
      {/* Hero Section */}
      <section
        id="home-hero"
        data-nav-theme="light"
        className="relative flex flex-col py-4 pt-10 md:pt-12 w-full overflow-hidden"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-[#021B4D] via-[#03112F] to-black">
          <div className="absolute inset-0 [perspective:200px]" style={{ opacity: 0.45 }}>
            <div className="absolute inset-0" style={{ transform: "rotateX(65deg)" }}>
              <div
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #4b5563 1px, transparent 0), linear-gradient(to bottom, #4b5563 1px, transparent 0)",
                  backgroundSize: "60px 60px",
                  backgroundRepeat: "repeat",
                  height: "300vh",
                  width: "600vw",
                  marginLeft: "-200%",
                  transformOrigin: "100% 0 0",
                  animation: "retro-grid-scroll 15s linear infinite",
                }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent to-90%" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="main-container relative z-10 flex flex-col items-center"
        >

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 rounded-full border border-blue-800/70 bg-white/10 py-1.5 pl-2 pr-4 md:mt-5">
            <div className="relative flex size-3.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75 duration-300" />
              <span className="relative inline-flex size-2 rounded-full bg-green-600" />
            </div>
            <p className="text-sm text-white/80">Join 250+ clients growing with us</p>
          </div>

          <h1 data-toc data-toc-depth="1" data-toc-title="Home" className="mt-8 max-w-4xl bg-gradient-to-r from-white to-slate-300 bg-clip-text text-center text-3xl sm:text-4xl md:text-5xl lg:text-[66px]/[1.2] font-medium leading-tight text-transparent">
            Where Ideas Meet Execution.
          </h1>

          <div className="mt-1">
            <SmokeTextReveal
              text="Architecting high impact digital products that convert, scale, and inspire. Empowering modern brands with AI driven engineering and strategic growth."
              className="my-0 max-w-4xl text-lg text-slate-400"
              delay={0.7}
            />
          </div>

          <p className="mt-6 hidden text-center text-sm text-slate-200 md:text-base">
            Architecting high impact digital products that convert, scale, and inspire. Empowering modern brands with AI driven engineering and strategic growth.
          </p>

          <div className="mt-10 flex gap-3">
            <SlideArrowLink
              to="/services"
              text="Our Services"
              primaryColor="#2563eb"
              className="border-blue-600 bg-white p-1.5 text-sm text-black shadow-lg shadow-blue-900/20 md:text-base"
            />
            <Link
              to="/contact"
              className="group flex cursor-pointer items-center gap-2 rounded-lg border border-blue-400 bg-white/10 px-5 py-3 text-xs text-white transition hover:bg-white/20 md:text-sm no-underline"
            >
              <Calendar className="h-4 w-4 transition-transform group-hover:scale-110" />
              Book a demo
            </Link>
          </div>

          <div className="mt-10 h-[3px] w-full max-w-[800px] bg-gradient-to-r from-white/10 via-blue-600 to-white/10" />

          <div className="grid w-full max-w-[930px] grid-cols-2 gap-8 py-16 md:grid-cols-4 md:py-18">
            <div className="text-center">
              <h2 data-toc-ignore className="text-2xl font-medium text-white md:text-3xl">
                <CountUp from={0} to={5} duration={2} delay={0.7} />+
              </h2>
              <p className="text-xs text-slate-300 md:text-sm">Years Experience</p>
            </div>
            <div className="text-center">
              <h2 data-toc-ignore className="text-2xl font-medium text-white md:text-3xl">
                <CountUp from={0} to={50} duration={2} delay={0.9} />+
              </h2>
              <p className="text-xs text-slate-300 md:text-sm">Projects Completed</p>
            </div>
            <div className="text-center">
              <h2 data-toc-ignore className="text-2xl font-medium text-white md:text-3xl">
                <CountUp from={0} to={100} duration={2} delay={1.1} />%
              </h2>
              <p className="text-xs text-slate-300 md:text-sm">On Time Delivery</p>
            </div>
            <div className="text-center">
              <h2 data-toc-ignore className="text-2xl font-medium text-white md:text-3xl">
                <CountUp from={0} to={500} duration={2} delay={1.3} />+
              </h2>
              <p className="text-xs text-slate-300 md:text-sm">Student Interns</p>
            </div>
          </div>
        </motion.div>
      </section>
      <style>
        {`
          @keyframes retro-grid-scroll {
            0% {
              transform: translateY(-50%);
            }
            100% {
              transform: translateY(0);
            }
          }
        `}
      </style>

      <Animationone />

      <Features7 />



      {/* Professional Services */}
      <ProfessionalServices />

      {/* Featured Projects */}
      <div className="h-full w-full bg-white relative">
        {/* Circuit Board - Light Pattern */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `
              repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
              repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
              radial-gradient(circle at 20px 20px, rgba(55, 65, 81, 0.12) 2px, transparent 2px),
              radial-gradient(circle at 40px 40px, rgba(55, 65, 81, 0.12) 2px, transparent 2px)
            `,
            backgroundSize: '40px 40px, 40px 40px, 40px 40px, 40px 40px',
          }}
        />
        <section data-nav-theme="light" className="relative z-10 pt-12 md:pt-16 pb-0 w-full h-full">
          <div className="flex justify-center mb-6">
            <SectionBadge emoji="🚀" label="Featured Projects" />
          </div>
          <AppleCardsCarouselDemo />
        </section>
      </div>

      {/* Voices of Growth */}
      <TestimonialsDualScroll />

      {/* Latest Insights Blogs */}
      <BlogPostCardDemo />

      {/* Bottom CTA */}
      <section className="w-full py-0">
        <div className="w-full bg-[#020617] relative overflow-hidden">
          {/* Purple Radial Glow Background */}
          <div
            className="absolute inset-0 z-0 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle 500px at 50% 100px, rgba(139,92,246,0.4), transparent)`,
            }}
          />
          <div className="main-container py-10 md:py-12 relative z-10">
            <div className="flex flex-col items-center text-center">
              <div className="max-w-4xl">
                <h3 data-toc data-toc-depth="1" data-toc-title="Get Started" className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight text-white">
                  Ready to launch your next product with the right team behind you?
                </h3>
                <div className="mt-8">
                  <SlideArrowLink
                    to="/contact"
                    text="Boost Your Project"
                    primaryColor="#2563eb"
                    className="border-blue-600 bg-white p-1.5 text-base shadow-[0_10px_30px_rgba(37,99,235,0.25)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
