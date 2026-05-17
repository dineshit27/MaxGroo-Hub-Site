import { motion } from "framer-motion";
import { SectionBadge } from "@/components/ui/section-badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Palette,
  Code,
  Megaphone,
  GraduationCap,
  Briefcase,
  Check,
  ArrowRight
} from "lucide-react";
import { ShineBorder } from "@/components/ui/shine-border";

const services = [
  {
    icon: Palette,
    title: "Creative Solutions",
    description: "Create stunning, user-friendly designs that captivate your audience.",
    features: ["Graphic Design", "Brand Identity", "Video Editing", "Social Media", "Poster Designing", "Print Media and more..."],
    bgClass: "bg-blue-500/10",
    iconClass: "text-blue-500",
    glowClass: "bg-blue-500/20",
    link: "/services"
  },
  {
    icon: Code,
    title: "Tech Solutions",
    description: "Build robust, scalable applications with cutting-edge technologies.",
    features: ["Web Development", "Mobile Apps", "Portfolio Websites", "E-Commerce Websites", "AI & ML Integration", "Automations and more..."],
    bgClass: "bg-green-500/10",
    iconClass: "text-green-500",
    glowClass: "bg-green-500/20",
    link: "/services"
  },
  {
    icon: Megaphone,
    title: "Business Solutions",
    description: "Grow your brand with data-driven marketing strategies.",
    features: ["SEO Optimization", "Branding & Promotions", "Social Media", "Business Websites", "Lead Generation", "Afflicate and more..."],
    bgClass: "bg-purple-500/10",
    iconClass: "text-purple-500",
    glowClass: "bg-purple-500/20",
    link: "/services"
  },
  {
    icon: GraduationCap,
    title: "MG StudentVerse",
    description: "Student-focused programs that connect learning with real-world opportunities.",
    features: ["Final Year Projects", "Project Mentorship", "Internship Programs", "Skill Development Programs", "Campus Ambassador Program", "Profile/Resume Building", "Freelance Opportunities", "Startup Support", "Job & Internship Updates"],
    bgClass: "bg-amber-500/10",
    iconClass: "text-amber-500",
    glowClass: "bg-amber-500/20",
    link: "/services"
  },
  {
    icon: Briefcase,
    title: "MG FreelanceVerse",
    description: "Tools and community to help freelancers win work, collaborate, and grow sustainably.",
    features: ["Freelance Project Marketplace", "Client Hiring Platform", "Freelancer Community", "Collaboration Rooms", "Client Excel Access", "LinkedIn Growth Support", "Contract and Proposal Templates", "Affiliate Programs"],
    bgClass: "bg-rose-500/10",
    iconClass: "text-rose-500",
    glowClass: "bg-rose-500/20",
    link: "/services"
  },
];


const parentVariant = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
};

const childVariant = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 20,
    },
  },
};

export default function ProfessionalServices() {
  return (
    <div className="relative overflow-hidden py-16 bg-white dark:bg-neutral-950 w-full">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      </div>

      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={parentVariant}
      >
        <div className="main-container relative z-10">
          <motion.div variants={childVariant}>
            <div className="mx-auto max-w-[800px] text-center">
              <div className="flex justify-center mb-4">
                <SectionBadge emoji="🛠️" label="Professional Services" />
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-6">
                Services We <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Deliver</span>
              </h2>
              <p className="text-base text-muted-foreground md:text-lg max-w-2xl mx-auto">
                We offer comprehensive solutions to help your business thrive in the digital age.
              </p>
            </div>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={childVariant}
                initial={{ opacity: 0, y: 28, rotate: i % 2 === 0 ? -2 : 2, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.08 }}
                whileHover={{ y: -10, rotate: i % 2 === 0 ? 1 : -1, scale: 1.015 }}
                className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 hover:border-primary hover:shadow-lg lg:p-6 transition-colors"
              >
                <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />
                <div className="relative z-10 flex h-full flex-col">
                  <div
                    className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg transition-colors ${service.bgClass}`}
                  >
                    <service.icon className={`h-7 w-7 ${service.iconClass}`} />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold lg:text-2xl text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mb-4 text-muted-foreground">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <Check className="h-4 w-4 text-primary" />
                        <span className="inline-flex items-center gap-2">
                          {feature}
                          {feature === "Job & Internship Updates" && (
                            <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                              Free
                            </span>
                          )}
                          {feature === "Freelancer Community" && (
                            <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-700">
                              Free
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto" />
                  <Button asChild className="mt-6 w-full bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer border-0">
                    <Link to={service.link}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
                <div
                  className={`absolute -right-20 -bottom-20 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity group-hover:opacity-100 ${service.glowClass}`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
