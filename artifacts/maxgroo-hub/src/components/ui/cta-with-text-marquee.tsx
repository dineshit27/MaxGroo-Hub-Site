import { cn } from "@/lib/utils";
import { ReactNode, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { SlideArrowButton } from "@/components/ui/slide-arrow-button";

interface VerticalMarqueeProps {
  children: ReactNode;
  pauseOnHover?: boolean;
  reverse?: boolean;
  className?: string;
  speed?: number;
}

function VerticalMarquee({
  children,
  pauseOnHover = false,
  reverse = false,
  className,
  speed = 30,
}: VerticalMarqueeProps) {
  return (
    <div
      className={cn("group flex flex-col overflow-hidden", className)}
      style={{ "--duration": `${speed}s` } as React.CSSProperties}
    >
      <div
        className={cn(
          "flex shrink-0 flex-col animate-marquee-vertical",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
      >
        {children}
      </div>
      <div
        className={cn(
          "flex shrink-0 flex-col animate-marquee-vertical",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}

const marqueeItems = [
  "Web Development",
  "Brand Identity",
  "AI & Automation",
  "Social Media",
  "Mobile Apps",
  "SEO & Growth",
  "UI/UX Design",
  "Video Editing",
];

export default function CTAWithVerticalMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const marqueeContainer = marqueeRef.current;
    if (!marqueeContainer) return;

    const updateOpacity = () => {
      const items = marqueeContainer.querySelectorAll(".marquee-item");
      const containerRect = marqueeContainer.getBoundingClientRect();
      const centerY = containerRect.top + containerRect.height / 2;

      items.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        const itemCenterY = itemRect.top + itemRect.height / 2;
        const distance = Math.abs(centerY - itemCenterY);
        const maxDistance = containerRect.height / 2;
        const normalizedDistance = Math.min(distance / maxDistance, 1);
        // Disable opacity reduction on mobile to fix the "fade issue"
        const factor = window.innerWidth < 768 ? 0 : 0.8;
        const opacity = 1 - normalizedDistance * factor;
        (item as HTMLElement).style.opacity = opacity.toString();
      });
    };

    let frameId: number;
    const loop = () => {
      updateOpacity();
      frameId = requestAnimationFrame(loop);
    };
    frameId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="relative w-full bg-[#020617] text-white flex items-center justify-center px-6 py-16 md:py-24 overflow-hidden border-t border-white/10">
      {/* Purple radial glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle 600px at 20% 50%, rgba(99,102,241,0.18), transparent)" }}
      />
      <div className="relative z-10 w-full max-w-7xl animate-fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Content */}
          <div className="space-y-8 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-1.5">
              <span className="inline-flex size-2 rounded-full bg-indigo-400 animate-pulse" />
              <span className="text-sm font-semibold text-indigo-300">
                Let's Build Together
              </span>
            </div>

            <h2 data-toc data-toc-depth="1" data-toc-title="Get Started" className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white animate-fade-in-up [animation-delay:200ms] font-poppins">
              Ready to{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 italic inline-block py-1 px-3">
                Grow
              </span>{" "}
              with MaxGroo?
            </h2>

            <p className="text-lg md:text-xl text-slate-400 leading-relaxed animate-fade-in-up [animation-delay:400ms]">
              From idea to impact — our team handles design, development, and
              growth marketing so you can focus on what matters most. Start your
              journey today.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in-up [animation-delay:600ms]">
              <SlideArrowButton
                id="cta-marquee-explore-services"
                text="EXPLORE SERVICES"
                primaryColor="#2563eb"
                onClick={() => navigate("/services")}
                className="border-blue-600 bg-white p-1.5 text-sm font-semibold shadow-[0_10px_30px_rgba(37,99,235,0.22)]"
              />
            </div>
          </div>

          {/* Right Marquee */}
          <div
            ref={marqueeRef}
            className="relative h-[500px] lg:h-[600px] flex items-center justify-center animate-fade-in-up [animation-delay:400ms]"
          >
            <div className="relative w-full h-full">
              <VerticalMarquee speed={18} className="h-full">
                {marqueeItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight py-6 marquee-item text-white transition-opacity duration-100"
                  >
                    {item}
                  </div>
                ))}
              </VerticalMarquee>

              {/* Top vignette */}
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-0 md:h-48 bg-gradient-to-b from-[#020617] via-[#020617]/70 to-transparent z-10" />

              {/* Bottom vignette */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-0 md:h-48 bg-gradient-to-t from-[#020617] via-[#020617]/70 to-transparent z-10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}