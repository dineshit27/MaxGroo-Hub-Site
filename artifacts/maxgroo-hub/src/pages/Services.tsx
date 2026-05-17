import IntegrationHero from "@/components/ui/integration-hero";
import AboutSection2 from "@/components/ui/about-section-2";
import { FeaturesAlternatingLayout01 } from "@/components/marketing/features/features-alternating-layout-01";
import CaseStudies2 from "@/components/ui/case-studies-2";
import Laptop3D from "@/components/ui/laptop-3d";
import FlipWordsResize from "@/components/ui/flip-words-resize";

export default function Services() {
  return (
    <div className="w-full overflow-hidden font-poppins">

      {/* ── Hero Section ── */}
      <section className="relative flex min-h-[65vh] flex-col overflow-hidden bg-black pb-16 pt-20 max-md:gap-16 md:flex-row items-center justify-between md:pb-20 md:pt-24 px-4 md:px-16 lg:px-24 xl:px-32">

        <div
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(180deg, #000000 0%, #05080F 20%, #032F3A 40%, #0891b2 70%, #22d3ee 100%)",
          }}
        />

        <div
          className="absolute inset-0 z-0 opacity-5 bg-repeat"
          style={{
            backgroundImage: 'url("https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png")',
            backgroundSize: '149.76px',
          }}
        />

        <div
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        <div
          className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(45deg, rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(-45deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Left Content */}
        <div className="relative z-10 flex flex-col items-center md:items-start">

          {/* Avatar community badge */}
          <div className="flex flex-wrap items-center justify-center p-1.5 rounded-full border border-slate-600 text-white text-xs gap-1">
            <div className="flex items-center">
              <img
                className="size-7 rounded-full border-2 border-white"
                src="https://i.pinimg.com/736x/14/dd/86/14dd862835356be4207953937f8a422f.jpg"
                alt="user1"
              />
              <img
                className="size-7 rounded-full border-2 border-white -translate-x-2"
                src="https://i.pinimg.com/736x/65/24/d8/6524d84dd23bcaae1cbba1b863ed8a94.jpg"
                alt="user2"
              />
              <img
                className="size-7 rounded-full border-2 border-white -translate-x-4"
                src="https://i.pinimg.com/736x/da/59/64/da59647bd31dd524c09991cb89949804.jpg"
                alt="user3"
              />
            </div>
            <p className="-translate-x-2">Join community of MG Hub</p>
          </div>

          {/* Headline */}
          <h1 data-toc data-toc-depth="1" data-toc-title="Services" className="text-center md:text-left text-3xl sm:text-4xl md:text-6xl font-semibold leading-tight md:leading-[1.1] max-w-4xl text-slate-50 mt-4">
            Solutions built to elevate your
          </h1>

          <div className="mt-2 flex justify-center md:justify-start" aria-hidden="true">
            <FlipWordsResize
              words={["GROWTH", "FUTURE", "SUCCESS", "POTENTIAL"]}
              duration={3000}
            />
          </div>

          {/* Subtext */}
          <p className="text-center md:text-left text-sm text-slate-300 max-w-lg mt-3">
            Unlock smarter workflows with tailored strategies designed to boost productivity,
            simplify challenges, and help you stay ahead in the competitive market.
          </p>

          {/* CTAs */}
          <div className="flex items-center gap-4 mt-8 text-sm">
            <a
              href="/contact"
              className="bg-white hover:bg-slate-200 text-black active:scale-95 transition-all rounded-md px-7 h-11 flex items-center font-medium"
            >
              Get started
            </a>
            <a
              href="#services"
              className="flex h-11 items-center gap-2 rounded-md border border-cyan-300/25 bg-gradient-to-r from-white/8 via-white/5 to-cyan-300/10 px-6 text-white transition-all active:scale-95 hover:border-cyan-200/60 hover:bg-cyan-300/15 hover:text-cyan-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
              </svg>
              <span>Explore Services</span>
            </a>
          </div>
        </div>

        {/* Right Image Card */}
        <div
          className="relative z-10 max-w-xs overflow-hidden rounded-3xl
                     border border-slate-500/40
                     ring-1 ring-white/10
                     shadow-[0_0_40px_rgba(99,102,241,0.25),0_0_80px_rgba(6,182,212,0.1)]
                     transition-all duration-300
                     bg-gradient-to-br from-slate-700/30 to-slate-900/30
                     backdrop-blur-sm"
        >
          {/* Gradient border overlay (top highlight) */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent z-10 pointer-events-none" />

          <img
            src="https://i.pinimg.com/1200x/d8/83/d6/d883d67854f5ea958fc66c0dc461b9e5.jpg"
            alt="Services showcase"
            className="w-full h-full object-cover transition-all duration-300"
          />
        </div>
      </section>

      <AboutSection2 />

      <FeaturesAlternatingLayout01 />

      <IntegrationHero />

      <CaseStudies2 />

      {/* ── Internships / Openings CTA ── */}
      <section
        data-nav-theme="dark"
        className="relative py-6 md:py-8 w-full overflow-hidden bg-[#020617]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(71,85,105,0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(71,85,105,0.15) 1px, transparent 1px),
            radial-gradient(circle at 50% 60%, rgba(236,72,153,0.15) 0%, rgba(168,85,247,0.05) 40%, transparent 70%)
          `,
          backgroundSize: "40px 40px, 40px 40px, 100% 100%",
        }}
      >
        <div className="main-container">
          <div className="grid items-center justify-center gap-6 md:gap-12 md:grid-cols-2">

            <div className="text-center md:text-left">
              <h2 data-toc data-toc-depth="1" data-toc-title="Internships & Openings" className="mb-6 text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-white">
                Internships &amp; Openings at{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">
                  MaxGroo Hub
                </span>
              </h2>
              <p className="text-lg leading-relaxed text-slate-300 lg:text-xl">
                Looking for your next growth move? Join our internship program or apply for current
                openings and work on real products with a high-impact team.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                <a
                  href="/internships"
                  className="inline-block rounded-full bg-[#a91079] px-5 py-2.5 text-sm md:text-lg font-medium text-white transition hover:scale-105 hover:bg-opacity-80 hover:shadow-xl lg:text-xl md:px-6 md:py-3"
                >
                  Explore Internships
                </a>
                <a
                  href="/contact"
                  className="inline-block rounded-full border border-white/30 px-5 py-2.5 text-sm md:text-lg font-medium text-white transition hover:bg-white/10 lg:text-xl md:px-6 md:py-3"
                >
                  See Openings
                </a>
              </div>
            </div>

            <div className="text-center w-full max-w-2xl mx-auto -my-16 md:-my-10">
              <Laptop3D />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
