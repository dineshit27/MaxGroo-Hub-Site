import { SectionBadge } from "@/components/ui/section-badge";

export function AboutBento() {
  return (
    <section className="py-20 sm:py-24 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Left: Large Image with Overlay Stats */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80"
              alt="Team collaboration"
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

            {/* Floating Stats on Image */}
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="p-5 bg-white/10 backdrop-blur-sm rounded-2xl">
                  <span className="text-3xl font-bold text-white">25+</span>
                  <p className="mt-1 text-white/80 text-sm">Projects Completed</p>
                </div>
                <div className="p-5 bg-white/10 backdrop-blur-sm rounded-2xl">
                  <span className="text-3xl font-bold text-white">87%</span>
                  <p className="mt-1 text-white/80 text-sm">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content & Stats */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div>
              <SectionBadge emoji="📝" label="Our Story" />
              <h2 className="mt-6 text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                How It All Started
              </h2>
              <p className="mt-4 text-slate-600 dark:text-neutral-400">
                It started with curiosity and a laptop. A team that genuinely cares about what we build and who we build it for. Every project we take on, we treat like it's our own.
              </p>
            </div>

            {/* Stacked Stats Cards */}
            <div className="mt-10 space-y-4">
              {/* Uptime Card */}
              <div className="p-6 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500 flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">30 Days</span>
                  <p className="text-slate-600 dark:text-neutral-400 text-sm">Intensive real-world internship program</p>
                </div>
              </div>

              {/* Integrations Card */}
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-neutral-900 flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-slate-200 dark:bg-neutral-800 flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7 text-slate-700 dark:text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">100%</span>
                  <p className="text-slate-600 dark:text-neutral-400 text-sm">On-time project delivery track record</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <a
              href="/services"
              className="mt-8 inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold hover:gap-3 transition-all duration-300 w-fit"
            >
              Learn what we do
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
