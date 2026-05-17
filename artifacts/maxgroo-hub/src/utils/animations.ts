import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const fadeInUp = { 
  hidden: { opacity: 0, y: 40 }, 
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } 
};

export const fadeInLeft = { 
  hidden: { opacity: 0, x: -40 }, 
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } 
};

export const fadeInRight = { 
  hidden: { opacity: 0, x: 40 }, 
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } 
};

export const staggerContainer = { 
  visible: { transition: { staggerChildren: 0.1 } } 
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

export function initScrollTrigger(element: HTMLElement | string, animProps: gsap.TweenVars) {
  return gsap.from(element, {
    scrollTrigger: {
      trigger: element,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    ...animProps
  });
}
