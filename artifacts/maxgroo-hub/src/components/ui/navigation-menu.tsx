"use client";

import * as React from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Navigation } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", shortName: "Home", href: "/" },
  { name: "About", shortName: "About", href: "/about" },
  { name: "Services", shortName: "Services", href: "/services" },
  { name: "Internships", shortName: "Intern", href: "/internships" },
  { name: "Blogs & Events", shortName: "Blogs", href: "/blogs-events" },
  { name: "Contact", shortName: "Contact", href: "/contact" },
];

const EXPAND_SCROLL_THRESHOLD = 80;

const containerVariants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      y: { type: "spring", damping: 18, stiffness: 250 },
      opacity: { duration: 0.3 },
      type: "spring",
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3rem",
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 300,
      when: "afterChildren",
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const logoVariants = {
  expanded: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { type: "spring", damping: 15 },
  },
  collapsed: {
    opacity: 0,
    x: -25,
    rotate: -180,
    transition: { duration: 0.3 },
  },
};

const itemVariants = {
  expanded: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: "spring", damping: 15 },
  },
  collapsed: {
    opacity: 0,
    x: -20,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

const collapsedIconVariants = {
  expanded: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  collapsed: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      damping: 15,
      stiffness: 300,
      delay: 0.15,
    },
  },
};

export function AnimatedNavFramer() {
  const [isExpanded, setExpanded] = React.useState(true);
  const [isPastHero, setIsPastHero] = React.useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  const navigate = useNavigate();
  const lastScrollY = React.useRef(0);
  const scrollPositionOnCollapse = React.useRef(0);

  React.useEffect(() => {
    const updateHeroPosition = () => {
      if (location.pathname !== "/") {
        setIsPastHero(false);
        return;
      }

      const hero = document.getElementById("home-hero");
      if (!hero) {
        setIsPastHero(false);
        return;
      }

      const heroBottom = hero.getBoundingClientRect().bottom;
      setIsPastHero(heroBottom <= 92);
    };

    updateHeroPosition();
    window.addEventListener("scroll", updateHeroPosition, { passive: true });
    window.addEventListener("resize", updateHeroPosition);

    return () => {
      window.removeEventListener("scroll", updateHeroPosition);
      window.removeEventListener("resize", updateHeroPosition);
    };
  }, [location.pathname]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;

    if (isExpanded && latest > previous && latest > 150) {
      setExpanded(false);
      scrollPositionOnCollapse.current = latest;
    } else if (
      !isExpanded &&
      latest < previous &&
      scrollPositionOnCollapse.current - latest > EXPAND_SCROLL_THRESHOLD
    ) {
      setExpanded(true);
    }

    lastScrollY.current = latest;
  });

  const handleNavContainerClick = () => {
    if (!isExpanded) {
      setExpanded(true);
    }
  };

  const shouldDockRight = !isExpanded && isPastHero;

  return (
    <div
      className={cn(
        "fixed top-6 z-50 transition-all duration-500",
        shouldDockRight ? "right-6 left-auto translate-x-0" : "left-1/2 -translate-x-1/2",
      )}
    >
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={isExpanded ? "expanded" : "collapsed"}
        variants={containerVariants}
        whileHover={!isExpanded ? { scale: 1.1 } : {}}
        whileTap={!isExpanded ? { scale: 0.95 } : {}}
        onClick={handleNavContainerClick}
        className={cn(
          "flex h-14 items-center overflow-hidden rounded-full border border-slate-200 bg-white/95 shadow-lg backdrop-blur-sm",
          isExpanded && "w-[min(calc(100vw-4px),1500px)] px-2.5 sm:px-4",
          !isExpanded && "cursor-pointer justify-center",
        )}
      >
        <motion.button
          type="button"
          variants={logoVariants}
          onClick={(e) => {
            e.stopPropagation();
            navigate("/");
          }}
          className="mr-2 flex flex-shrink-0 items-center gap-2 pl-3 pr-3 font-semibold text-slate-900"
        >
          <Navigation className="h-6 w-6" />
          <span className="hidden text-sm font-semibold md:inline">MaxGroo Hub</span>
        </motion.button>

        <motion.div
          className={cn(
            "flex flex-1 items-center justify-end gap-1 pr-4 sm:gap-3 sm:pr-5 md:gap-4 md:pr-6",
            !isExpanded && "pointer-events-none",
          )}
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <motion.button
                key={item.name}
                type="button"
                variants={itemVariants}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(item.href);
                }}
                className={cn(
                  "whitespace-nowrap px-2 py-1 text-xs font-medium transition-colors sm:px-3 sm:text-sm md:px-3.5",
                  isActive
                    ? "text-slate-900"
                    : "text-slate-500 hover:text-slate-900",
                )}
              >
                <span className="hidden sm:inline">{item.name}</span>
                <span className="sm:hidden">{item.shortName}</span>
              </motion.button>
            );
          })}
        </motion.div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <motion.div
            variants={collapsedIconVariants}
            animate={isExpanded ? "expanded" : "collapsed"}
            className="text-slate-700"
          >
            <Menu className="h-6 w-6" />
          </motion.div>
        </div>
      </motion.nav>
    </div>
  );
}

export default function NavigationMenuDemo() {
  return (
    <>
      <AnimatedNavFramer />
      <main className="container mx-auto px-4">
        <div className="h-screen pt-24">
          <h1 className="text-center text-4xl font-bold">
            Navigation with Framer Motion
          </h1>
          <p className="mt-4 text-center text-muted-foreground">
            Scroll down to see the magic. Click the circle to expand it back.
          </p>
        </div>
        <div className="h-[200vh] rounded-lg bg-muted p-8">
          <h2 className="text-2xl font-bold">Page Content</h2>
          <p className="mt-4">
            This animation is powered by Framer Motion, providing a fluid,
            physics-based feel.
          </p>
        </div>
      </main>
    </>
  );
}
