"use client";

import {
  BarChart3,
  Globe,
  RefreshCw,
  Shield,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface Feature180Props {
  badge?: {
    label: string;
    variant?: "default" | "secondary" | "outline";
  };
  heading?: string;
  description?: string;
  image?: {
    src: string;
    alt: string;
  };
  features?: FeatureItem[];
  className?: string;
}

export const feature180Demo: Feature180Props = {
  badge: { label: "Why Choose Us", variant: "default" },
  heading:
    "Elevate Your Growth with <strong>MaxGroo Hub</strong>",
  description:
    "We provide the perfect ecosystem for you to learn, build, and accelerate your career through hands-on experience and expert guidance.",
  image: {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=900&fit=crop",
    alt: "Team collaboration",
  },
  features: [
    {
      icon: Zap,
      title: "Real-World Experience",
      description:
        "Step away from theoretical learning. Work on live projects that have a measurable impact and build a portfolio that truly stands out.",
    },
    {
      icon: Shield,
      title: "Expert Mentorship",
      description:
        "Learn directly from industry professionals. Get personalized feedback, code reviews, and guidance throughout your entire journey.",
    },
    {
      icon: BarChart3,
      title: "Career Acceleration",
      description:
        "We don't just teach skills, we build careers. Gain the confidence and practical knowledge needed to land your dream role.",
    },
    {
      icon: RefreshCw,
      title: "Modern Tech Stack",
      description:
        "Master the tools that top companies use. Our curriculum is constantly updated to reflect the latest industry standards and frameworks.",
    },
    {
      icon: Globe,
      title: "Collaborative Community",
      description:
        "Join a network of driven peers. Participate in team sprints, agile workflows, and collaborative problem-solving sessions.",
    },
    {
      icon: Sparkles,
      title: "Guaranteed Outcomes",
      description:
        "Leave with a verifiable certificate, an offer letter for your internship, and tangible projects to showcase your abilities.",
    },
  ],
};

export function Feature180({
  badge,
  heading,
  description,
  image,
  features = [],
  className,
}: Feature180Props) {
  return (
    <section className={cn("py-16 md:py-24", className)}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:gap-0">
          {/* Left Column - Sticky */}
          <div className="md:w-[45%] md:pr-12">
            <div className="md:sticky md:top-[100px]">
              {badge && (
                <div className="mb-6">
                  <Badge variant={badge.variant ?? "default"}>
                    {badge.label}
                  </Badge>
                </div>
              )}
              {heading && (
                <h2
                  className="text-3xl font-black leading-tight md:text-5xl [&>strong]:text-primary [&>strong]:font-black text-slate-900 dark:text-white"
                  dangerouslySetInnerHTML={{ __html: heading }}
                />
              )}
              {description && (
                <p className="mt-6 max-w-md text-base text-muted-foreground md:text-lg">
                  {description}
                </p>
              )}
              {image && (
                <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-xl border border-border/50 shadow-lg">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Vertical Divider */}
          <div className="hidden w-px bg-border/50 md:block" />

          {/* Right Column - Cards */}
          <div className="md:w-[55%] md:pl-12">
            <div className="space-y-4 md:space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="group/feature180 rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-6 hover:border-primary/50 transition-colors shadow-sm"
                  >
                    <div className="flex gap-4">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="size-6" />
                      </div>
                      <div className="pt-0.5">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-base text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
