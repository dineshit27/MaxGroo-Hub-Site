"use client";
import React from "react";
import { motion } from "framer-motion";
import { Star, Award, Target, Zap, Shield } from "lucide-react";
import { SectionBadge } from "@/components/ui/section-badge";

const pageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const pullUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const cardSpin = {
  hidden: { opacity: 0, rotateX: 10, y: 18 },
  visible: { opacity: 1, rotateX: 0, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const AboutWhyUs = () => {
  return (
    <motion.section className="py-16 px-6 relative font-manrope w-full bg-slate-50 dark:bg-slate-950 overflow-hidden" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.22 }} variants={pageVariants}>
      {/* Circuit Board Pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            radial-gradient(circle at 20px 20px, rgba(55, 65, 81, 0.12) 2px, transparent 2px),
            radial-gradient(circle at 40px 40px, rgba(55, 65, 81, 0.12) 2px, transparent 2px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        <motion.div className="lg:col-span-4 space-y-6" variants={pullUp}>
          <div className="space-y-6">
            <div>
              <SectionBadge emoji="🎯" label="Why Choose Us" />
            </div>
            <h2 className="text-7xl font-bold text-slate-900 tracking-tighter font-poppins">
              Why us
            </h2>
            <ul className="space-y-4 grid grid-cols-2 gap-2 items-center">
              <li className="flex items-center gap-3 text-slate-500 font-medium">
                <Award className="size-4 text-slate-900" /> Experience
              </li>
              <li className="flex items-center gap-3 text-slate-500 font-medium">
                <Target className="size-4 text-slate-900" /> Consistency
              </li>
              <li className="flex items-center gap-3 text-slate-500 font-medium">
                <Zap className="size-4 text-slate-900" /> Quality
              </li>
              <li className="flex items-center gap-3 text-slate-500 font-medium">
                <Shield className="size-4 text-slate-900" /> Dedication
              </li>
            </ul>
          </div>

          <motion.div className="space-y-6" variants={cardSpin}>
            <div className="flex gap-1 text-orange-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
              <span className="text-xs font-bold text-slate-900 ml-2">
                5.0 / 5
              </span>
            </div>
            <p className="text-slate-600 text-pretty italic text-lg leading-relaxed">
              "We approached MaxGroo Hub to build a custom Expense Management tool. The result was a highly intuitive and powerful tool that has greatly improved our financial efficiency."
            </p>
            <div>
              <p className="font-bold text-slate-900">Moorthy G</p>
              <p className="text-sm text-slate-400">
                Manager, A.S.Shipping Agency
              </p>
            </div>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-8 flex flex-col gap-8">
          <motion.div className="max-w-2xl ml-auto text-center md:text-left" variants={pullUp}>
            <h3 className="text-3xl font-medium text-slate-900 leading-tight text-pretty">
              We build tailored digital experiences that elevate your brand and drive measurable growth.
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full items-end">
            <StatColumn
              number="25+"
              label="Completed projects"
              sub="delivered with 4K quality"
            />
            <StatColumn
              number="87%"
              label="Client satisfaction"
              sub="based on recent feedback"
            />
            <StatColumn
              number="100%"
              label="On-time delivery"
              sub="meeting every deadline"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const StatColumn = ({ number, label, sub }: any) => (
  <motion.div className="p-5 rounded-3xl group relative border border-slate-800 bg-slate-950 flex flex-col justify-end gap-10 min-h-60 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2" variants={cardSpin} whileHover={{ y: -10, scale: 1.02, rotate: -1 }}>
    <span className="text-5xl font-bold text-white tracking-tighter">
      {number}
    </span>
    <div className="space-y-1">
      <p className="font-medium text-white text-sm md:text-base">{label}</p>
      <p className="text-xs text-slate-400">{sub}</p>
    </div>
  </motion.div>
);
