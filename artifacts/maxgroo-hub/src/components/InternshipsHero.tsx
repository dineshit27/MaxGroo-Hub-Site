import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatedLines } from "@/components/ui/animated-lines";
import CountUp from "@/components/ui/count-up";
import { Keyboard } from "@/components/ui/keyboard";
import { TypingAnimation } from "@/components/ui/typing-animation";

const stats = [
  { value: 500, suffix: "+", label: "Student Interns" },
  { value: 20, suffix: "+", label: "Domains" },
  { value: 100, suffix: "%", label: "Hands-on" },
  { value: 30, suffix: "", label: "Day Program" },
];

const InternshipsHero = () => {
  const [hasAnimatedStats, setHasAnimatedStats] = useState(false);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setHasAnimatedStats(true);
    });
    return () => {
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-pink-500 via-red-600 to-red-700 pt-10 pb-12 md:pt-16 md:pb-16">
      {/* Pulse-stripe animated background */}
      <AnimatedLines />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none" />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 sm:px-10">
        <motion.h1
          data-toc data-toc-depth="1" data-toc-title="Internships"
          className="max-w-xl lg:max-w-3xl text-4xl font-semibold leading-tight md:leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          Kickstart your career with{" "}
          <span className="relative">our</span>{" "}
          <TypingAnimation
            words={["Internships.", "Mentorship.", "Growth.", "Opportunities."]}
            typeSpeed={80}
            deleteSpeed={50}
            pauseDelay={2000}
            loop
            className="text-white inline-block font-sans"
          />
        </motion.h1>

        <motion.p
          className="mt-5 max-w-xl text-base text-white/80 sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2, ease: "easeOut" }}
        >
          Gain hands-on experience by working on real-world projects with our
          multidisciplinary team of designers, engineers, and strategists.
        </motion.p>

        <motion.div
          className="mt-8 flex gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3, ease: "easeOut" }}
        >
          <motion.a
            href="https://forms.gle/y3pzXgsWoXPkqBL5A"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-neutral-50 px-6 py-3 text-sm font-semibold text-neutral-950"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            Apply Now
            <span className="flex size-6 items-center justify-center rounded-full bg-neutral-950 text-neutral-50">
              <ArrowUpRight className="size-3.5" />
            </span>
          </motion.a>
          <motion.a
            href="#learn-more"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            Learn More
          </motion.a>
        </motion.div>
      </div>

      {/* Interactive Keyboard */}
      <motion.div
        className="relative z-10 flex w-full items-center justify-center py-10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
      >
        <Keyboard enableSound />
      </motion.div>

      {/* Stats row */}
      <motion.div
        className="relative z-10 mt-8 grid grid-cols-2 gap-6 sm:mt-10 md:grid-cols-4 px-6 sm:px-10 max-w-4xl mx-auto w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4, ease: "easeOut" }}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              <CountUp from={0} to={stat.value} duration={2} />{stat.suffix}
            </p>
            <p className="mt-1 text-sm text-white/70">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default InternshipsHero;
