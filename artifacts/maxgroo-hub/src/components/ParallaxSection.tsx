import { ReactNode, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}

export function ParallaxSection({ children, className = "", speed = 1 }: ParallaxSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Disable on mobile
    if (window.innerWidth < 768) return;

    const ctx = gsap.context(() => {
      // Find children that we want to parallax
      const elements = containerRef.current?.querySelectorAll(".parallax-item");
      
      if (elements && elements.length > 0) {
        elements.forEach((el, index) => {
          // Stagger the speed slightly based on index
          const yOffset = (index % 3 + 1) * 30 * speed;
          
          gsap.to(el, {
            y: yOffset,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            }
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
