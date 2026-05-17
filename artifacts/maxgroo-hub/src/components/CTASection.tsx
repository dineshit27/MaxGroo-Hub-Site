import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeInUp } from "@/utils/animations";

interface CTASectionProps {
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
}

export function CTASection({ title, subtitle, primaryCta, secondaryCta }: CTASectionProps) {
  return (
    <section className="py-24 relative overflow-hidden bg-[#020617]">
      {/* Magenta Orb Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "#020617",
          backgroundImage: `
            linear-gradient(to right, rgba(71,85,105,0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(71,85,105,0.15) 1px, transparent 1px),
            radial-gradient(circle at 50% 60%, rgba(236,72,153,0.15) 0%, rgba(168,85,247,0.05) 40%, transparent 70%)
          `,
          backgroundSize: "40px 40px, 40px 40px, 100% 100%",
        }}
      />

      <div className="main-container relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 rounded-full bg-gradient-to-r from-primary to-accent text-white font-medium hover:opacity-90 shadow-[0_0_20px_rgba(0,245,255,0.2)] transition-all text-lg">
              {primaryCta}
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-full border-white/20 bg-white/5 backdrop-blur hover:bg-white/10 font-medium transition-all text-lg">
              {secondaryCta}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
