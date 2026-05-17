"use client";
import React from "react";
import Color from "color";
import { motion } from "framer-motion";
import { SectionBadge } from "@/components/ui/section-badge";
import { HighlightCardSprites } from "@/components/ui/highlight-card-sprites";
import "./highlight-cards.css";

/* ── Utilities ──────────────────────────────────────────── */
const LOCALE = "en-US";

function darkenColor(color: string, by = 0.1): string {
  return Color(color).darken(by).rgb().string();
}

function formatDecimal(n: number, dp = 0) {
  return new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: 0,
    maximumFractionDigits: dp,
  }).format(n);
}

function formatPercent(p: number) {
  return new Intl.NumberFormat(LOCALE, { style: "percent" }).format(p);
}

/* ── Data ───────────────────────────────────────────────── */
interface CardData {
  color: string;
  background: string;
  icon: string;
  title: string;
  description: string;
  rating: number;
  completion: number;
}

const cardData: CardData[] = [
  {
    color: "hsl(4, 56%, 48%)",
    background: "hc-grass-top-down",
    icon: "hc-link",
    title: "Resilience",
    description:
      "Learn how to tackle adversity, challenges, and professional setbacks.",
    rating: 4.1,
    completion: 0.12,
  },
  {
    color: "hsl(158, 43%, 33%)",
    background: "hc-grass-left",
    icon: "hc-people",
    title: "Growth",
    description:
      "Create a development plan that best fits your goals and sense of purpose.",
    rating: 4.5,
    completion: 0.32,
  },
  {
    color: "hsl(32, 62%, 47%)",
    background: "hc-curves",
    icon: "hc-link",
    title: "Engagement",
    description:
      "Develop your sense of belonging and an active involvement in meaningful communities.",
    rating: 5,
    completion: 0.8,
  },
  {
    color: "hsl(320, 60%, 58%)",
    background: "hc-circles-top",
    icon: "hc-ribbon",
    title: "Visioning",
    description:
      "Learn how to strategize and formulate your own professional goals.",
    rating: 4.6,
    completion: 1,
  },
  {
    color: "hsl(225, 58%, 53%)",
    background: "hc-circles-corner",
    icon: "hc-coil",
    title: "Goal Orientation",
    description:
      "Adapt your strategies to maximize personal and professional success.",
    rating: 4.2,
    completion: 0.46,
  },
  {
    color: "hsl(262, 44%, 53%)",
    background: "hc-grass-bottom",
    icon: "hc-ribbon",
    title: "Self-belief",
    description:
      "Gain confidence in your abilities and foment an empowered mindset to overcome.",
    rating: 3.9,
    completion: 0.6,
  },
];

/* ── Sub-components ─────────────────────────────────────── */
/* ── Sub-components ─────────────────────────────────────── */
function HCIcon({ name }: { name: string }) {
  return (
    <svg className="hc-icon" width="16px" height="16px" aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

function HCBackground({ name }: { name: string }) {
  return (
    <svg className="hc-card__bg" width="648px" height="648px" aria-hidden="true">
      <use href={`#${name}`} />
    </svg>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.92 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 150,
      damping: 15
    }
  }
};

function HighlightCard({
  background,
  icon,
  title,
  description,
  color,
  rating,
  completion,
}: CardData) {
  const cardStyle = { backgroundColor: color, color: darkenColor(color) };
  const catStyle = { color };

  return (
    <motion.div 
      variants={cardVariants}
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        boxShadow: "0 20px 40px -12px rgba(0,0,0,0.3)"
      }}
      className="hc-card cursor-pointer" 
      style={cardStyle}
    >
      <HCBackground name={background} />
      <div className="hc-card__header">
        <div className="hc-card__label">Organizational</div>
        <div className="hc-card__category">
          <HCIcon name="hc-star-8" />
          <span className="hc-card__category-icon" style={catStyle}>
            <HCIcon name={icon} />
          </span>
        </div>
      </div>
      <div className="hc-card__content">
        <h2 className="hc-card__title">{title}</h2>
        <p className="hc-card__description">{description}</p>
        <div className="hc-card__stats">
          <div className="hc-card__rating">
            <HCIcon name="hc-star" />
            {formatDecimal(rating, 1)}
          </div>
          <div className="hc-card__completion">
            <HCIcon name="hc-check-circle" />
            {formatPercent(completion)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

/* ── Main Export ─────────────────────────────────────────── */
export function AboutCoreValues() {
  return (
    <section className="highlight-cards-section py-16 lg:py-24 relative w-full">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="mx-auto max-w-[760px] text-center"
        >
          <div className="flex justify-center mb-4">
            <SectionBadge emoji="⚡" label="Everything you need" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl text-slate-900 dark:text-white font-poppins">
            Built for{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500 italic pr-2 pb-1">
              modern teams
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            A comprehensive suite of tools designed to help teams collaborate
            and succeed.
          </p>
        </motion.div>

        {/* Card Grid */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 lg:mt-16 flex justify-center"
        >
          <HighlightCardSprites />
          <div className="hc-card-grid">
            {cardData.map((card, i) => (
              <HighlightCard key={i} {...card} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
