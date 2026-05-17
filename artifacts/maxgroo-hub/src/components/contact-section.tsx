import React from "react";

export function ContactSection() {
  return (
    <>
      <style>
        {`
          .grid-pattern {
            background-image:
              linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
            background-size: 32px 32px;
          }

          .map-pin-glow {
            filter: drop-shadow(0 0 8px #3b82f6) drop-shadow(0 0 20px #2563eb);
          }

          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          .fade-up { animation: fadeUp 0.6s ease both; }
          .delay-1 { animation-delay: 0.1s; }
          .delay-2 { animation-delay: 0.2s; }
          .delay-3 { animation-delay: 0.3s; }
          .delay-4 { animation-delay: 0.4s; }
          .delay-5 { animation-delay: 0.5s; }
        `}
      </style>
      <div className="w-full font-sans">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden border-y border-neutral-800 bg-neutral-950 min-h-[600px]">
          {/* LEFT COLUMN: Info + Map */}
          <div className="relative p-10 flex flex-col justify-between bg-neutral-950 overflow-hidden">
            {/* Mail icon */}
            <div className="fade-up">
              <div className="w-12 h-12 rounded-xl bg-neutral-800 border border-neutral-700 flex items-center justify-center mb-8 shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>

              <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
                Contact us
              </h1>
              <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
                We are always looking for ways to improve our products and services.
                Contact us and let us know how we can help you.
              </p>

              {/* Contact details */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-neutral-400 text-xs">
                <span>contact@yoursaas.ai</span>
                <span className="text-neutral-600">•</span>
                <span>+1 (800) 123 XX21</span>
                <span className="text-neutral-600">•</span>
                <span>support@yoursaas.ai</span>
              </div>
            </div>

            {/* World Map */}
            <div className="relative mt-10 fade-up delay-2">
              {/* "We are here" tooltip */}
              <div
                className="absolute z-10"
                style={{ left: "47%", top: "36%", transform: "translate(-50%, -100%)" }}
              >
                <div className="bg-neutral-800 border border-neutral-600 text-white text-xs px-3 py-1 rounded-full shadow-lg whitespace-nowrap mb-1">
                  We are here
                </div>
                {/* Pin line */}
                <div className="flex flex-col items-center">
                  <div className="w-px h-6 bg-blue-500 map-pin-glow"></div>
                  <div className="w-2 h-2 rounded-full bg-blue-400 map-pin-glow"></div>
                </div>
              </div>

              {/* SVG World Map */}
              <img
                src="https://assets.aceternity.com/pro/world.svg"
                alt="World Map"
                className="w-full opacity-60 select-none pointer-events-none"
                style={{ filter: "brightness(0.7) contrast(1.1)" }}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Form */}
          <div className="relative grid-pattern p-10 bg-neutral-900 border-t lg:border-t-0 lg:border-l border-neutral-800">
            {/* Decorative squares top-right */}
            <div className="absolute top-4 right-4 grid grid-cols-4 gap-1 opacity-30 pointer-events-none select-none">
              <div className="w-5 h-5 rounded-sm bg-neutral-600"></div>
              <div className="w-5 h-5 rounded-sm bg-neutral-700"></div>
              <div className="w-5 h-5 rounded-sm border border-neutral-600"></div>
              <div className="w-5 h-5 rounded-sm border border-neutral-700"></div>
              <div className="w-5 h-5 rounded-sm border border-neutral-700"></div>
              <div className="w-5 h-5 rounded-sm bg-neutral-700 opacity-50"></div>
              <div className="w-5 h-5 rounded-sm border border-neutral-600"></div>
              <div className="w-5 h-5 rounded-sm border border-neutral-700"></div>
            </div>

            <div className="space-y-5 relative z-10">
              {/* Full name */}
              <div className="fade-up delay-1">
                <label className="block text-sm font-medium text-neutral-200 mb-2">
                  Full name
                </label>
                <input
                  type="text"
                  placeholder="Manu Arora"
                  className="w-full bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 rounded-lg px-4 py-3 text-sm transition-colors duration-150 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Email */}
              <div className="fade-up delay-2">
                <label className="block text-sm font-medium text-neutral-200 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="support@aceternity.com"
                  className="w-full bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 rounded-lg px-4 py-3 text-sm transition-colors duration-150 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Company */}
              <div className="fade-up delay-3">
                <label className="block text-sm font-medium text-neutral-200 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  placeholder="Aceternity Labs LLC"
                  className="w-full bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 rounded-lg px-4 py-3 text-sm transition-colors duration-150 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Message */}
              <div className="fade-up delay-4">
                <label className="block text-sm font-medium text-neutral-200 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Type your message here"
                  className="w-full bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 rounded-lg px-4 py-3 text-sm transition-colors duration-150 resize-y focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                ></textarea>
              </div>

              {/* Submit */}
              <div className="fade-up delay-5 pt-1">
                <button
                  type="button"
                  className="bg-neutral-700 hover:bg-neutral-600 active:bg-neutral-800 text-white font-medium text-sm px-6 py-2.5 rounded-lg transition-colors duration-150 border border-neutral-600"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
