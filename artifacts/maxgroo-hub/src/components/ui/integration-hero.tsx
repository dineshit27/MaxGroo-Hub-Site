"use client";

import React from "react";


import { SectionBadge } from "@/components/ui/section-badge";

type Tool = { name: string; logo: string };

const ROW1: Tool[] = [
  { name: "React", logo: "https://api.iconify.design/logos:react.svg" },
  { name: "Next.js", logo: "https://api.iconify.design/logos:nextjs-icon.svg" },
  { name: "TypeScript", logo: "https://api.iconify.design/logos:typescript-icon.svg" },
  { name: "Tailwind CSS", logo: "https://api.iconify.design/logos:tailwindcss-icon.svg" },
  { name: "Vercel", logo: "https://api.iconify.design/logos:vercel-icon.svg" },
  { name: "Supabase", logo: "https://api.iconify.design/logos:supabase-icon.svg" },
];

const ROW2: Tool[] = [
  { name: "Node.js", logo: "https://api.iconify.design/logos:nodejs-icon.svg" },
  { name: "Python", logo: "https://api.iconify.design/logos:python.svg" },
  { name: "PostgreSQL", logo: "https://api.iconify.design/logos:postgresql.svg" },
  { name: "Docker", logo: "https://api.iconify.design/logos:docker-icon.svg" },
  { name: "AWS", logo: "https://api.iconify.design/logos:aws.svg" },
  { name: "GitHub", logo: "https://api.iconify.design/logos:github-icon.svg" },
];

const ROW3: Tool[] = [
  { name: "Figma", logo: "https://api.iconify.design/logos:figma.svg" },
  { name: "Notion", logo: "https://api.iconify.design/logos:notion-icon.svg" },
  { name: "Stripe", logo: "https://api.iconify.design/logos:stripe.svg" },
  { name: "OpenAI", logo: "https://api.iconify.design/logos:openai-icon.svg" },
  { name: "Claude AI", logo: "https://api.iconify.design/logos:anthropic-icon.svg" },
  { name: "VS Code", logo: "https://api.iconify.design/logos:visual-studio-code.svg" },
];

export default function IntegrationHero() {
  return (
    <section className="relative py-20 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.04)_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <div className="flex justify-center mb-4">
            <SectionBadge emoji="🛠️" label="Tech Stack" />
          </div>
          <h2 className="my-3 text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            Tools & Tech We <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Use</span>
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            Leveraging modern tools and AI for faster, high-quality results.
          </p>
        </div>


        {/* Marquee Row 1 — scrolls left */}
        <div className="mt-12 relative mb-6 overflow-hidden">
          <div className="flex animate-scroll-left" style={{ width: 'max-content' }}>
            {[...ROW1, ...ROW1].map((tool, i) => (
              <div
                key={`r1-${i}`}
                className="mx-2 px-4 py-2.5 rounded-xl border border-indigo-100 bg-white flex items-center gap-3 shrink-0"
              >
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                  <img src={tool.logo} alt={tool.name} className="w-6 h-6 object-contain" loading="lazy" />
                </div>
                <span className="text-slate-900 text-sm font-medium whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </div>
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10 hidden md:block" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10 hidden md:block" />
        </div>

        {/* Marquee Row 2 — scrolls right */}
        <div className="relative mb-6 overflow-hidden">
          <div className="flex animate-scroll-right" style={{ width: 'max-content' }}>
            {[...ROW2, ...ROW2].map((tool, i) => (
              <div
                key={`r2-${i}`}
                className="mx-2 px-4 py-2.5 rounded-xl border border-indigo-100 bg-white flex items-center gap-3 shrink-0"
              >
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                  <img src={tool.logo} alt={tool.name} className="w-6 h-6 object-contain" loading="lazy" />
                </div>
                <span className="text-slate-900 text-sm font-medium whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </div>
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10 hidden md:block" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10 hidden md:block" />
        </div>

        {/* Marquee Row 3 — scrolls left */}
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-left" style={{ width: 'max-content' }}>
            {[...ROW3, ...ROW3].map((tool, i) => (
              <div
                key={`r3-${i}`}
                className="mx-2 px-4 py-2.5 rounded-xl border border-indigo-100 bg-white flex items-center gap-3 shrink-0"
              >
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                  <img src={tool.logo} alt={tool.name} className="w-6 h-6 object-contain" loading="lazy" />
                </div>
                <span className="text-slate-900 text-sm font-medium whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </div>
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10 hidden md:block" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10 hidden md:block" />
        </div>
      </div>

      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 30s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
