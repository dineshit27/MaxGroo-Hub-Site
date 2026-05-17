"use client";

import { ArrowRight } from "lucide-react";
import Earth from "@/components/globe";
import { Sparkles } from "@/components/sparkles";
import { Button } from "@/components/ui/button";

export default function Featured_05() {
  return (
    <section data-nav-theme="dark" className="relative mx-auto mt-48 w-full overflow-hidden border border-slate-700/80 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 py-16 shadow-[0_20px_60px_rgba(2,6,23,0.6)] md:px-16 md:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_45%,rgba(56,189,248,0.18),rgba(2,6,23,0)_45%)]" />

      <div className="relative z-10 flex flex-col-reverse items-center justify-between gap-10 md:flex-row">
        <div className="z-10 max-w-xl text-left">
          <h1 className="text-3xl font-normal text-slate-100">
            Build with <span className="text-primary">Ruixen UI</span>{" "}
            <span className="text-slate-300">
              Empower your team with fast, elegant, and scalable UI components.
              Ruixen UI brings simplicity and performance to your modern apps.
            </span>
          </h1>
          <Button className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300">
            Join Today <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="relative h-[300px] w-full max-w-xl overflow-hidden md:h-[380px]">
          <Earth className="absolute inset-x-0 top-0 z-10 mx-auto w-[260px] md:w-[340px] lg:w-[380px]" />
          <div className="absolute inset-x-0 -bottom-16 h-72 overflow-hidden mask-[radial-gradient(50%_50%,white,transparent)] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,#3273ff,transparent_90%)] before:opacity-40 after:absolute after:-left-1/2 after:top-1/2 after:aspect-[1/0.7] after:w-[200%] after:rounded-[10%] after:border-t after:border-[#163474] after:bg-[#08132b]">
            <Sparkles
              density={800}
              speed={1.2}
              size={1.2}
              direction="top"
              opacitySpeed={2}
              color="#32A7FF"
              className="absolute inset-x-0 bottom-0 h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}