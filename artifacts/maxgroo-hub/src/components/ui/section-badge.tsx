import { motion } from "framer-motion";

interface SectionBadgeProps {
  emoji: string;
  label: string;
  className?: string;
}

export function SectionBadge({ emoji, label, className = "" }: SectionBadgeProps) {
  return (
    <motion.div
      className={`relative inline-flex items-center rounded-full p-[1px] shadow-sm ${className}`}
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, rgba(59,130,246,0.95), rgba(168,85,247,0.95), rgba(236,72,153,0.95), rgba(59,130,246,0.95))",
          backgroundSize: "300% 100%",
          filter: "blur(0.25px)",
        }}
        animate={{ backgroundPositionX: ["0%", "100%", "0%"] }}
        transition={{ duration: 6, ease: "linear", repeat: Infinity }}
      />

      <div className="relative inline-flex items-center divide-x divide-gray-200 rounded-full bg-white/85 py-1 text-sm backdrop-blur-sm dark:divide-white/15 dark:bg-neutral-950/80">
        <span className="pr-1 pl-3 text-lg leading-none">{emoji}</span>
        <span
          data-toc
          data-toc-depth="2"
          data-toc-title={label}
          className="pl-2 pr-5 font-medium bg-gradient-to-r from-rose-500 to-indigo-500 bg-clip-text text-transparent"
        >
          {label}
        </span>
      </div>

      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[-20%] w-[40%] rounded-full bg-white/40 blur-xl dark:bg-white/10"
        animate={{ x: ["0%", "260%"] }}
        transition={{ duration: 4.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.2 }}
      />
    </motion.div>
  );
}
