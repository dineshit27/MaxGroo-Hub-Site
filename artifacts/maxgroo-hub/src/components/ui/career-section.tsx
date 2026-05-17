import { motion } from "framer-motion";
import { SectionBadge } from "@/components/ui/section-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, ArrowRight } from "lucide-react";

const JOBS = [
  {
    title: "Campus Ambassador",
    department: "Community",
    description: "Represent MaxGroo Hub at your campus, grow our student network, and be the face of our brand in your college.",
    location: "Remote",
    type: "Part-time",
  },
  {
    title: "Professional Freelancer",
    department: "Freelance",
    description: "Collaborate with our team on project-based work across design, development, or content on your own schedule.",
    location: "Remote",
    type: "Contract",
  },
  {
    title: "Digital Marketing Expert",
    department: "Marketing",
    description: "Drive brand growth through SEO, paid campaigns, social media strategy, and data-driven performance marketing.",
    location: "Remote",
    type: "Part-time",
  },
];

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

export default function CareerSection() {
  return (
    <motion.section
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={{
        initial: { opacity: 0 },
        animate: {
          opacity: 1,
          transition: {
            when: "beforeChildren",
            staggerChildren: 0.1,
          },
        },
      }}
      className="bg-white dark:bg-neutral-950 w-full border-t border-border"
    >
      <div className="main-container pb-16">
        <div className="py-16 text-center lg:py-24">
          <div className="flex justify-center mb-4">
            <SectionBadge emoji="💼" label="We're Hiring!" />
          </div>
          <h2 data-toc data-toc-depth="1" data-toc-title="Careers" className="text-4xl font-black text-slate-900 dark:text-white md:text-5xl">
            Join our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">team</span>
          </h2>
          <motion.p
            variants={childVariant}
            className="mx-auto max-w-[768px] text-lg text-muted-foreground lg:text-xl"
          >
            We hire passionate people and foster a culture that empowers your best work.
          </motion.p>
        </div>
        <div className="flex flex-col gap-x-16 gap-y-16 lg:flex-row">
          <ul className="flex w-full flex-col gap-8 lg:w-1/2">
            {JOBS.map((job, n) => (
              <motion.li
                key={n}
                variants={childVariant}
                initial={{ opacity: 0, x: n % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: n * 0.07 }}
                whileHover={{ x: 4, scale: 1.01 }}
                className="group border-t border-border pt-6 transition-colors hover:border-primary/50"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://forms.gle/rhV4jMSgj9SQDwQX6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-semibold text-slate-900 dark:text-white transition-colors group-hover:text-primary hover:underline cursor-pointer"
                  >
                    {job.title}
                  </a>
                  <Badge className="text-sm font-medium" variant="outline">{job.department}</Badge>
                </div>
                <p className="mt-2 text-muted-foreground">
                  {job.description}
                </p>
                <ul className="mt-5 flex flex-wrap items-center gap-5">
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="opacity-80 h-4 w-4" /> {job.location}
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="opacity-80 h-4 w-4" /> {job.type}
                  </li>
                  <li className="md:ml-auto">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => window.open("https://forms.gle/rhV4jMSgj9SQDwQX6", "_blank")}
                      className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors cursor-pointer"
                    >
                      Learn more
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </li>
                </ul>
              </motion.li>
            ))}
          </ul>
          <motion.div
            variants={{
              initial: { opacity: 0, x: 30 },
              animate: {
                opacity: 1,
                x: 0,
                transition: {
                  type: "spring",
                  stiffness: 200,
                  damping: 25,
                },
              },
            }}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -8, scale: 1.01 }}
            className="w-full lg:w-1/2"
          >
            <img
              src="https://plus.unsplash.com/premium_vector-1771947469052-0357886311d3?q=80&w=722&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Careers image"
              loading="lazy"
              className="h-[450px] w-full rounded-lg object-cover shadow-lg transition-shadow duration-300 hover:shadow-xl lg:h-[650px]"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
