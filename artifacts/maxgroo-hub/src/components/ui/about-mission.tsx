"use client";

import { motion } from "framer-motion";
import {
  Atom,
  Clapperboard,
  Columns3,
  Leaf,
  TrendingUp,
  Users
} from "lucide-react";
import { SectionBadge } from "@/components/ui/section-badge";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

const leftVariants = {
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const rightVariants = {
  hidden: { opacity: 0, x: 28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const orbVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 170, damping: 18 },
  },
};

export const AboutMission = () => {
  return (
    <motion.section className="bg-white dark:bg-neutral-950 relative w-full pb-10 pt-16 overflow-hidden" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.22 }} variants={containerVariants}>
      {/* Circuit Board - Light Pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            radial-gradient(circle at 20px 20px, rgba(55, 65, 81, 0.12) 2px, transparent 2px),
            radial-gradient(circle at 40px 40px, rgba(55, 65, 81, 0.12) 2px, transparent 2px)
          `,
          backgroundSize: '40px 40px, 40px 40px, 40px 40px, 40px 40px',
        }}
      />

      <motion.div className="relative z-10" variants={containerVariants}>
        <motion.div className="text-center mb-8" variants={leftVariants}>
          <div className="flex justify-center mb-4">
            <SectionBadge emoji="🎯" label="Our Purpose" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-slate-900 dark:text-white">Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 italic pr-2 pb-1">Mission & Vision</span></h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-neutral-400">
            The core principles that drive our innovation and shape our future.
          </p>
        </motion.div>
        <div className="main-container py-8 md:py-12 space-y-12 md:space-y-16">
          {/* Our Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div variants={leftVariants}>
              <h2 className="text-3xl lg:text-4xl uppercase font-bold mb-8 text-slate-900 dark:text-white font-poppins">
                Our Mission
              </h2>
              <p className="text-xl dark:text-neutral-400 text-neutral-600 mb-8 leading-relaxed">
                We believe technology should empower everyone to create, innovate,
                and solve meaningful problems. Our mission is to democratize
                access to powerful tools that were once only available to large
                corporations.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <motion.div className="text-center group" variants={orbVariants} whileHover={{ y: -8, scale: 1.04 }}>
                <div className="w-16 h-16 dark:bg-blue-950/50 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110">
                  <Atom className="text-blue-500 w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold dark:text-neutral-200 text-neutral-900 mb-1">
                  Innovation
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Cutting-edge tech
                </p>
              </motion.div>
              <motion.div className="text-center group" variants={orbVariants} whileHover={{ y: -8, scale: 1.04 }}>
                <div className="w-16 h-16 dark:bg-green-950/50 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110">
                  <Columns3 className="text-green-500 w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold dark:text-neutral-200 text-neutral-900 mb-1">
                  Accessibility
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Tools for all
                </p>
              </motion.div>
              <motion.div className="text-center group" variants={orbVariants} whileHover={{ y: -8, scale: 1.04 }}>
                <div className="w-16 h-16 dark:bg-purple-950/50 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110">
                  <Clapperboard className="text-purple-500 w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold dark:text-neutral-200 text-neutral-900 mb-1">
                  Impact
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Meaningful change
                </p>
              </motion.div>
            </div>
          </div>

          {/* Our Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div className="order-2 md:order-1 grid grid-cols-1 sm:grid-cols-3 gap-6" variants={rightVariants}>
              <motion.div className="text-center group" variants={orbVariants} whileHover={{ y: -8, scale: 1.04 }}>
                <div className="w-16 h-16 dark:bg-emerald-950/50 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110">
                  <Leaf className="text-emerald-500 w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold dark:text-neutral-200 text-neutral-900 mb-1">
                  Sustainability
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Timeless solutions
                </p>
              </motion.div>
              <motion.div className="text-center group" variants={orbVariants} whileHover={{ y: -8, scale: 1.04 }}>
                <div className="w-16 h-16 dark:bg-blue-950/50 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110">
                  <TrendingUp className="text-blue-500 w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold dark:text-neutral-200 text-neutral-900 mb-1">
                  Scalability
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Exponential growth
                </p>
              </motion.div>
              <motion.div className="text-center group" variants={orbVariants} whileHover={{ y: -8, scale: 1.04 }}>
                <div className="w-16 h-16 dark:bg-indigo-950/50 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110">
                  <Users className="text-indigo-500 w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold dark:text-neutral-200 text-neutral-900 mb-1">
                  Community
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Human-centric
                </p>
              </motion.div>
            </motion.div>
            <motion.div className="order-1 md:order-2" variants={rightVariants}>
              <h2 className="text-3xl lg:text-4xl uppercase font-bold mb-8 text-slate-900 dark:text-white font-poppins">
                Our Vision
              </h2>
              <p className="text-xl dark:text-neutral-400 text-neutral-600 mb-8 leading-relaxed">
                We envision a world where digital solutions seamlessly integrate with human needs, fostering sustainable growth and empowering businesses to scale effortlessly.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
};
