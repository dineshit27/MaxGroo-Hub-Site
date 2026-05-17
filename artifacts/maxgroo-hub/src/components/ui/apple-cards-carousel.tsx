import { useMemo, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export interface AppleCardData {
  category: string;
  title: string;
  src: string;
  content?: ReactNode;
}

interface CardProps {
  card: AppleCardData;
  index: number;
}

interface CarouselProps {
  items: ReactNode[];
}

export function Card({ card, index }: CardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.45, delay: index * 0.05 }}
          whileHover={{ y: -8, scale: 1.01 }}
          className="group relative cursor-pointer h-[210px] w-[85vw] sm:h-[260px] sm:w-[340px] md:h-[320px] md:w-[480px] shrink-0 overflow-hidden rounded-3xl border border-border/60 text-left shadow-[0_25px_60px_-32px_rgba(30,41,59,0.45)]"
        >
          <img
            src={card.src}
            alt={card.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/25 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.35),transparent_35%)] opacity-70" />
          <div className="absolute bottom-0 p-6 md:p-8">
            <p className="mb-2 text-sm font-medium tracking-wide text-white/80">{card.category}</p>
            <h3 className="text-2xl md:text-3xl font-poppins font-semibold leading-tight text-white">{card.title}</h3>
          </div>
        </motion.div>
      </DialogTrigger>
      <DialogContent className="max-w-4xl overflow-hidden p-0 border-none bg-slate-950/90 backdrop-blur-xl">
        <DialogHeader className="sr-only">
          <DialogTitle>{card.title}</DialogTitle>
        </DialogHeader>
        <div className="relative w-full overflow-hidden rounded-t-lg">
          <img
            src={card.src}
            alt={card.title}
            className="w-full h-auto max-h-[70vh] object-contain mx-auto"
          />
        </div>
        <div className="p-6 bg-slate-900/50 border-t border-white/10">
          <p className="text-sm font-medium text-blue-400 mb-1">{card.category}</p>
          <h2 className="text-2xl font-bold text-white">{card.title}</h2>
          {card.content && <div className="mt-4 text-slate-300">{card.content}</div>}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Carousel({ items }: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const canScroll = useMemo(() => items.length > 1, [items.length]);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = Math.round(el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto py-4 px-4 md:px-10 lg:px-12 scroll-pl-4 md:scroll-pl-10 lg:scroll-pl-12 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, idx) => (
          <div key={idx} className="snap-center md:snap-start shrink-0">
            {item}
          </div>
        ))}
      </div>

      {canScroll && (
        <div className="mt-6 pb-8 flex items-center justify-end gap-2 px-6 sm:px-10 md:px-16 lg:px-28">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-950 text-white hover:bg-slate-800 transition-colors"
            aria-label="Scroll left"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-950 text-white hover:bg-slate-800 transition-colors"
            aria-label="Scroll right"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
