import { ReactNode } from "react";
import { motion } from "framer-motion";
import { useMouseTilt } from "@/hooks/useMouseTilt";
import { scaleIn } from "@/utils/animations";

interface Card3DProps {
  children: ReactNode;
  colorData: { bg: string; border: string; glow: string; gradient: string };
  className?: string;
}

export function Card3D({ children, colorData, className = "" }: Card3DProps) {
  const tilt = useMouseTilt(10);

  return (
    <motion.div variants={scaleIn} className="h-full w-full" style={{ perspective: "1000px" }}>
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        onMouseEnter={tilt.onMouseEnter}
        className={`relative h-full w-full rounded-2xl p-6 sm:p-8 flex flex-col transition-shadow duration-300 overflow-hidden group ${className}`}
        style={{
          ...tilt.style,
          background: colorData.bg,
          borderColor: colorData.border,
          borderWidth: "1px",
          boxShadow: `0 12px 28px -16px rgba(15, 23, 42, 0.28), 0 0 20px ${colorData.glow} inset`,
        }}
      >
        {/* Hover gradient overlay */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: colorData.gradient }}
        />
        
        <div className="relative z-10 h-full flex flex-col">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
