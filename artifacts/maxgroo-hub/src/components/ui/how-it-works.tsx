import { Rocket, Settings, Code2, PenTool, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionBadge } from "@/components/ui/section-badge";

const PROCESS = [
  { 
    title: "Discovery", 
    desc: "Understanding your vision, goals, and target audience.",
    icon: Search
  },
  { 
    title: "Strategy", 
    desc: "Crafting a tailored roadmap and architecture.",
    icon: Settings
  },
  { 
    title: "Design", 
    desc: "Creating intuitive, stunning user experiences.",
    icon: PenTool
  },
  { 
    title: "Build", 
    desc: "Agile development with continuous feedback loops.",
    icon: Code2
  },
  { 
    title: "Launch", 
    desc: "Deployment, monitoring, and ongoing support.",
    icon: Rocket
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-32 bg-secondary/45 w-full">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto mb-16 text-center">
          <div className="flex justify-center mb-6">
            <SectionBadge emoji="⚙️" label="How We Work" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Process</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            From discovery to launch, every step is designed for speed and clarity.
          </p>
        </div>

        <div className="hidden md:block">
          <div className="relative">
            {/* Connecting Line */}
            <div className="bg-border absolute right-0 left-0 mt-6 h-0.5" />

            <div className="grid grid-cols-5 gap-4">
              {PROCESS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative">
                    <div className="border-border bg-background relative z-10 mx-auto flex size-12 items-center justify-center rounded-full border-2 transition-transform hover:scale-110">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <div className="mt-6 text-center">
                      <h3 className="text-lg font-semibold text-balance dark:text-white">{step.title}</h3>
                      <p className="text-muted-foreground mt-2 text-sm text-balance">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden">
          <div className="relative space-y-4">
            {/* Connecting Vertical Line */}
            <div className="bg-border absolute top-0 bottom-0 left-4 w-px" />

            {PROCESS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative flex items-start gap-4">
                  <div className="border-border bg-background flex size-8 shrink-0 items-center justify-center rounded-full border sm:border-2 relative z-10">
                    <Icon className="size-4 text-primary" />
                  </div>
                  <div className="bg-card/80 grow rounded-lg border border-border p-4 shadow-sm">
                    <div>
                      <span className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Step {index + 1}</span>
                      <h3 className="mt-1 font-semibold dark:text-white text-lg">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground mt-2 text-sm">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
