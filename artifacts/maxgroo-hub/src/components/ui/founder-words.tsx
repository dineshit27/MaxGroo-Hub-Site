import { Quote } from "lucide-react";
import { Highlighter } from "@/components/ui/highlighter";

export default function FounderWordsSection() {
  return (
    <section className="py-24 bg-background w-full">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Column - Image */}
          <div className="relative h-[500px] md:h-[650px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/founders.jpg"
              alt="MaxGroo Hub workspace"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Optional overlay if needed */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Right Column - Text & Profile */}
          <div className="flex flex-col justify-center space-y-8">
            {/* Outline Quote Icon */}
            <svg
              className="w-14 h-14 text-foreground/20 dark:text-white/20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
              <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.99c1.01 0 1.01 0 1.01 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
            </svg>

            <div className="space-y-6 text-lg md:text-xl leading-relaxed text-foreground/80 dark:text-slate-300">
              <p className="text-left">
                Welcome to MaxGroo Hub, a platform built with a vision to empower
                businesses, students, and creators through{" "}
                <Highlighter action="highlight" color="#e0e7ff" isView={true}>
                  innovation, creativity, and technology
                </Highlighter>
                . Our mission is to deliver{" "}
                <Highlighter action="highlight" color="#dcfce7" isView={true}>
                  impactful digital solutions
                </Highlighter>{" "}
                in marketing, design, web/app development, and project services while creating opportunities for learning and growth. At MaxGroo Hub, we believe in{" "}
                <Highlighter action="underline" color="#6366f1" isView={true} strokeWidth={2}>
                  quality, creativity, and continuous improvement
                </Highlighter>
                , and we are committed to helping our clients and community achieve success in the digital world.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <div className="relative p-[2px] rounded-full bg-gradient-to-tr from-green-500 to-emerald-400 shadow-[0_0_15px_rgba(34,197,94,0.4)]">
                <img
                  src="https://i.pinimg.com/736x/be/3a/9e/be3a9ec574d30ef373aa7df1d8f5e3bc.jpg"
                  alt="Founder CEO"
                  className="w-14 h-14 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-300 border-2 border-white dark:border-slate-900"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-foreground text-lg">Uma M</span>
                <span className="text-sm text-muted-foreground">Founder & CEO, MaxGroo Hub</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
