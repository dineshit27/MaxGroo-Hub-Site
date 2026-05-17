import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils"; // Your utility for merging class names

// Prop types remain the same
export interface Stat {
  icon: React.ReactNode;
  label: string;
}

export interface AnimatedHikeCardProps {
  title: string;
  images: string[];
  stats: Stat[];
  description: string;
  href: string;
  className?: string;
}

export const AnimatedHikeCard = React.forwardRef<
  HTMLAnchorElement,
  AnimatedHikeCardProps
>(({ title, images, stats, description, href, className }, ref) => {
  const [isTriggered, setIsTriggered] = React.useState(false);
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  return (
    <>
    <a
      ref={ref}
      href={href}
      className={cn(
        "group relative block w-full max-w-sm cursor-pointer rounded-2xl border bg-card p-6 text-card-foreground shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg lg:max-w-md",
        className
      )}
      aria-label={`Learn more about ${title}`}
    >
      <div className="flex flex-col">
        {/* Card Header: Title and Arrow */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tighter">{title}</h2>
          <div 
            className="p-2 -mr-2 rounded-full hover:bg-primary/10 transition-colors"
            onMouseEnter={() => setIsTriggered(true)}
            onMouseLeave={() => setIsTriggered(false)}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsTriggered(!isTriggered);
            }}
          >
            <ArrowRight className={cn(
              "h-6 w-6 transition-transform duration-300 ease-in-out",
              isTriggered && "translate-x-1"
            )} />
          </div>
        </div>

        {/* Stacked Images with CORRECTED Hover Animation */}
        <div className="relative mb-6 h-32">
          {images.map((src, index) => (
            <div
              key={index}
              className={cn(
                "absolute h-full w-[40%] overflow-hidden rounded-lg border-2 border-background shadow-md transition-all duration-300 ease-in-out",
                // Animation triggers when isTriggered is true
                isTriggered && "translate-x-[var(--tx)] rotate-[var(--r)]"
              )}
              style={{
                // Set initial transform for the stacked look
                transform: `translateX(${index * 32}px)`,
                // Define CSS variables for the hover state transforms
                '--tx': `${index * 80}px`,
                '--r': `${index * 5 - 5}deg`,
                zIndex: images.length - index,
              } as React.CSSProperties}
            >
              <img
                src={src}
                alt={`${title} view ${index + 1}`}
                className="h-full w-full object-cover cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedImage(src);
                }}
              />
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mb-4 flex items-center space-x-4 text-sm text-muted-foreground">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center space-x-1.5">
              {stat.icon}
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </a>

    {selectedImage && (
      <div 
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm cursor-zoom-out"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setSelectedImage(null);
        }}
      >
        <img 
          src={selectedImage} 
          alt="Full screen view" 
          className="max-h-[90vh] max-w-[90vw] rounded-xl shadow-2xl object-contain cursor-default" 
          onClick={(e) => e.stopPropagation()} 
        />
        <button
          className="absolute top-4 right-4 text-white hover:text-gray-300 p-2"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setSelectedImage(null);
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
    )}
    </>
  );
});

AnimatedHikeCard.displayName = "AnimatedHikeCard";
