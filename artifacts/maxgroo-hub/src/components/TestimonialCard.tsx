import { getCardColor } from "@/utils/colorSystem";

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  quote: string;
  index: number;
}

export function TestimonialCard({ name, role, company, quote, index }: TestimonialCardProps) {
  const color = getCardColor(index);
  const initials = name.split(" ").map(n => n[0]).join("").substring(0, 2);

  return (
    <div className="w-[350px] shrink-0 p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <div 
          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold font-poppins shrink-0"
          style={{ backgroundColor: color.accent, boxShadow: `0 0 15px ${color.glow}` }}
        >
          {initials}
        </div>
        <div>
          <h4 className="font-poppins font-semibold text-foreground">{name}</h4>
          <p className="text-sm text-muted-foreground">{role} @ {company}</p>
        </div>
      </div>
      <p className="text-foreground/90 italic leading-relaxed text-sm flex-1">
        "{quote}"
      </p>
    </div>
  );
}
