import { SectionBadge } from "@/components/ui/section-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import {
  Layers,
  Award,
  MessagesSquare,
  GraduationCap,
  ShieldCheck,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

export default function Features7() {
  const features = [
    {
      icon: Layers,
      title: "Multi-Domain Expertise",
      description: "From full-stack development and AI integration to professional video editing and SEO, we cover all your digital needs under one roof.",
      color: "blue",
      btnText: "Explore Services",
      link: "/services"
    },
    {
      icon: Award,
      title: "4K Quality Deliverables",
      description: "We don't settle for \"good enough.\" Every project is delivered with meticulous attention to detail and industry-leading professional standards.",
      color: "red",
      btnText: "Our Work",
      link: "/about"
    },
    {
      icon: MessagesSquare,
      title: "Transparent Collaboration",
      description: "Stay in the loop with real-time updates, transparent pricing, and 5-10 revisions to ensure your complete satisfaction.",
      color: "green",
      btnText: "How We Work",
      link: "/about"
    },
    {
      icon: GraduationCap,
      title: "Professional Internships",
      description: "Empowering the next generation with real-world project exposure, 24/7 expert guidance, and industry-ready technical skill sets.",
      color: "yellow",
      btnText: "Join Program",
      link: "/internships"
    },
    {
      icon: ShieldCheck,
      title: "Proven Reliability",
      description: "With a 100% on-time delivery record and no hidden costs, we ensure your project is completed exactly as promised, every single time.",
      color: "purple",
      btnText: "Why Us",
      link: "/about"
    }
  ];

  return (
    <div className="w-full bg-white relative overflow-hidden">
      {/* Circuit Board - Light Pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
            radial-gradient(circle at 20px 20px, rgba(55, 65, 81, 0.12) 2px, transparent 2px),
            radial-gradient(circle at 40px 40px, rgba(55, 65, 81, 0.12) 2px, transparent 2px)
          `,
          backgroundSize: '40px 40px, 40px 40px, 40px 40px, 40px 40px',
        }}
      />

      <section className="relative z-10 mx-auto max-w-7xl px-4 py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-4xl text-center"
        >
          <div className="flex justify-center mb-6">
            <SectionBadge emoji="🚀" label="Our Core Features" />
          </div>
          <h2 className="my-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900">
            What Makes Us <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 italic pr-2 pb-1">Unique</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We combine strategy, design, and technology to help you move from idea to execution with clarity and speed.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 mb-8">
          {features.slice(0, 2).map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <Card className="border-slate-200/60 shadow-sm hover:shadow-md transition-shadow group overflow-hidden h-full">
                <CardHeader className="pb-4">
                  <div className={`mb-4 w-fit rounded-2xl p-3 transition-transform group-hover:scale-110 ${feature.color === 'blue' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'
                    }`}>
                    <feature.icon className="size-8" />
                  </div>
                  <CardTitle className="text-2xl font-bold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-6 text-slate-600 leading-relaxed text-lg">
                    {feature.description}
                  </p>
                  <Button asChild variant="ghost" className="p-0 hover:bg-transparent text-blue-600 hover:text-blue-700 font-semibold group/btn cursor-pointer">
                    <Link to={feature.link}>
                      {feature.btnText} <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.slice(2).map((feature, idx) => (
            <motion.div
              key={idx + 2}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 + 0.2 }}
            >
              <Card className="border-slate-200/60 shadow-sm hover:shadow-md transition-shadow group h-full">
                <CardHeader className="pb-4">
                  <div className={`mb-4 w-fit rounded-xl p-2.5 transition-transform group-hover:scale-110 ${feature.color === 'green' ? 'bg-green-50 text-green-600' :
                      feature.color === 'yellow' ? 'bg-yellow-50 text-yellow-600' :
                        'bg-purple-50 text-purple-600'
                    }`}>
                    <feature.icon className="size-6" />
                  </div>
                  <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                  <Button asChild variant="ghost" className="p-0 hover:bg-transparent text-slate-900 hover:text-blue-600 font-medium group/btn cursor-pointer">
                    <Link to={feature.link}>
                      {feature.btnText} <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

