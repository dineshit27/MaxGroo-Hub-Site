import {
  Home,
  GraduationCap,
  HeartPulse,
  Sparkles,
  Users,
  Lightbulb,
  Handshake,
  ShieldCheck,
  Rocket
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionBadge } from "@/components/ui/section-badge";
import { Callout, CalloutTitle, CalloutContent } from "@/components/ui/callout";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: Sparkles,
    title: "Premium Quality",
    description: "Every deliverable is something we are genuinely proud to hand over.",
    variant: "default" as const,
  },
  {
    icon: Handshake,
    title: "Affordable Solutions",
    description: "Transparent pricing with no hidden fees. What we quote is what you pay.",
    variant: "success" as const,
  },
  {
    icon: Users,
    title: "Flexible Revisions",
    description: "We provide real room to refine. Your feedback shapes the final output.",
    variant: "warning" as const,
  },
  {
    icon: GraduationCap,
    title: "24/7 Expert Guidance",
    description: "Support and mentorship for students and clients alike.",
    variant: "error" as const,
  },
  {
    icon: Lightbulb,
    title: "Creative Freedom",
    description: "We encourage bold ideas and provide the space to experiment and innovate.",
    variant: "default" as const,
  },
];

const culturePoints = [
  {
    icon: HeartPulse,
    title: "Diversity & Inclusion",
    description:
      "We celebrate differences and create an environment where everyone feels valued and heard.",
    tags: ["Inclusive", "Equal Opportunity", "Belonging"],
  },
  {
    icon: Rocket,
    title: "Innovation & Experimentation",
    description:
      "We encourage trying new things, learning from failures, and pushing boundaries.",
    tags: ["Creative", "Bold", "Forward-Thinking"],
  },
  {
    icon: ShieldCheck,
    title: "Transparency & Trust",
    description:
      "Open communication, honest feedback, and building trust at every level of the organization.",
    tags: ["Open", "Honest", "Accountable"],
  },
];

export default function CultureValues() {
  return (
    <section className="w-full bg-white dark:bg-neutral-950 overflow-hidden">
      <div className="main-container py-16 md:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="flex justify-center mb-4">
            <SectionBadge emoji="❤️" label="Culture & Values" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-slate-900 dark:text-white">Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Culture & Values</span></h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            What makes us unique and drives our success
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-poppins">Culture First</h3>
            <p className="mt-4 text-muted-foreground">
              We believe that a strong culture is the foundation of success. Our workplace is built on
              trust, respect, and a shared commitment to excellence.
            </p>

            <div className="mt-8 space-y-4">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
                >
                  <Callout variant={benefit.variant} icon={benefit.icon}>
                    <CalloutTitle>{benefit.title}</CalloutTitle>
                    <CalloutContent>{benefit.description}</CalloutContent>
                  </Callout>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-4">
            {culturePoints.map((culture, idx) => (
              <motion.div
                key={culture.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.15 }}
              >
                <Card className="bg-card/50">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <culture.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">{culture.title}</h4>
                        <p className="mt-2 text-sm text-muted-foreground">{culture.description}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {culture.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
