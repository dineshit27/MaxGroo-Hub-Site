import { motion, type Variants } from "framer-motion";
import InternshipsHero from "@/components/InternshipsHero";
import {
  Code, Smartphone, Layout, Brain, TrendingUp, PenTool, Video, FileText, Database,
  CheckCircle, Target, Award, Briefcase, Star,
  Coffee, Binary, Bug, Sparkles, Cpu, BarChart4, ShieldCheck, Cloud, Infinity, Link, Terminal
} from "lucide-react";
import { BentoGrid } from "@/components/BentoGrid";
import { Card3D } from "@/components/Card3D";
import { getCardColor } from "@/utils/colorSystem";
import CareerSection from "@/components/ui/career-section";
import { SectionBadge } from "@/components/ui/section-badge";
import { ShineBorder } from "@/components/ui/shine-border";

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const DOMAINS = [
  { title: "Web Dev", icon: Code },
  { title: "App Dev", icon: Smartphone },
  { title: "UI/UX", icon: Layout },
  { title: "AI/ML", icon: Brain },
  { title: "Java Dev", icon: Coffee },
  { title: "Python Dev", icon: Terminal },
  { title: "Software Testing", icon: Bug },
  { title: "Prompt Engineering", icon: Sparkles },
  { title: "Machine Learning", icon: Cpu },
  { title: "Data Analytics", icon: BarChart4 },
  { title: "Cyber Security", icon: ShieldCheck },
  { title: "Cloud Computing", icon: Cloud },
  { title: "Business Dev", icon: Briefcase },
  { title: "Blockchain", icon: Link },
  { title: "DevOps", icon: Infinity },
  { title: "Digital Marketing", icon: TrendingUp },
  { title: "Graphic Design", icon: PenTool },
  { title: "Video Editing", icon: Video },
  { title: "Content Writing", icon: FileText },
  { title: "Data Science", icon: Database },
];

const SKILLS = [
  "Real Project Experience", "Industry Standard Tools", "Team Collaboration",
  "Code Reviews", "Presentation Skills", "Portfolio Building",
  "Agile Methodologies", "Domain Knowledge", "Problem Solving"
];

const BENEFITS = [
  { title: "Certificate & Offer Letter", desc: "Gain official internship experience, certificate, and offer letter from our collab.", icon: Award, size: "col-span-1 md:col-span-2" },
  { title: "24/7 Expert Guidance", desc: "Got a doubt at 11pm? We're around. Learn from those who actually know.", icon: Target, size: "col-span-1" },
  { title: "Real-World Tasks", desc: "No dummy work. You'll be working on real tasks using modern tools.", icon: Briefcase, size: "col-span-1" },
  { title: "Task-based Options", desc: "Can't commit to 30 days? We have task-based formats available too.", icon: Layout, size: "col-span-1 md:col-span-2" },
  { title: "Complete Resources", desc: "Access to all learning materials, ppts, and resources provided.", icon: FileText, size: "col-span-1" },
  { title: "Portfolio Ready", desc: "Leave with hands-on practice and a solid proof of your technical skills.", icon: Star, size: "col-span-1 md:col-span-2" },
  { title: "Chance to Get Hired", desc: "If you shine, there's a real opportunity to join the MaxGroo team.", icon: CheckCircle, size: "col-span-1 md:col-span-3" },
];

export default function Internships() {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero */}
      <InternshipsHero />



      {/* Domains */}
      <motion.section className="py-12 w-full bg-white relative text-gray-800 overflow-hidden" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.22 }} variants={sectionVariants}>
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
        <div className="main-container">
          <motion.div className="mb-12 text-center max-w-3xl mx-auto" variants={itemVariants}>
            <div className="flex justify-center mb-4">
              <SectionBadge emoji="🗺️" label="Choose Your Domain" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white font-poppins">Choose Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Path</span></h2>
            <p className="mt-3 text-muted-foreground text-base md:text-lg">Pick a domain aligned with your interests and build real, portfolio-ready outcomes.</p>
          </motion.div>
          <div className="flex items-start flex-wrap py-2 -mx-[15px] gap-y-[16px]">
            {DOMAINS.map((domain, i) => {
              const bgColors = [
                "bg-[#f9b234]",
                "bg-[#3ecd5e]",
                "bg-[#e44002]",
                "bg-[#952aff]",
                "bg-[#cd3e94]",
                "bg-[#4c49ea]",
              ];
              const bgColor = bgColors[i % bgColors.length];

              return (
                <motion.div key={i} className="basis-full sm:basis-[calc(50%-30px)] lg:basis-[calc(33.33333%-30px)] mx-[15px] overflow-hidden rounded-[28px]" variants={itemVariants} initial={{ opacity: 0, y: 22, scale: 0.97, rotate: i % 2 === 0 ? -1.5 : 1.5 }} whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: i * 0.03 }} whileHover={{ y: -8, scale: 1.02 }}>
                  <a href="#" className="block p-[24px_20px] bg-[#121212] overflow-hidden relative group">
                    <div className={`absolute -top-[75px] -right-[75px] w-[128px] h-[128px] rounded-full z-[1] transition-all duration-500 ease-in-out group-hover:scale-[10] ${bgColor}`}></div>

                    <div className="z-[2] relative min-h-[87px]">
                      <domain.icon className="size-10 text-white/80 mb-6 group-hover:text-white transition-colors" aria-hidden="true" />
                      <div className="font-bold text-3xl text-white">
                        {domain.title}
                      </div>
                    </div>
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Skills */}
      <motion.section className="py-24 w-full" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.22 }} variants={sectionVariants}>
        <div className="main-container">
          <motion.div className="mb-16 text-center max-w-3xl mx-auto" variants={itemVariants}>
            <div className="flex justify-center mb-6">
              <SectionBadge emoji="🛠️" label="Skills You'll Master" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white font-poppins">Skills That <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Ship</span></h2>
            <p className="mt-3 text-muted-foreground text-base md:text-lg">Develop practical abilities that teams value in fast-moving product environments.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SKILLS.map((skill, i) => (
              <motion.div key={i} className="relative overflow-hidden p-4 rounded-xl bg-card/80 border border-border hover:border-accent/50 transition-colors flex items-center gap-3" variants={itemVariants} initial={{ opacity: 0, y: 16, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: i * 0.04 }} whileHover={{ y: -5, scale: 1.01 }}>
                <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />
                <CheckCircle className="w-5 h-5 text-accent relative z-10" />
                <span className="font-medium relative z-10">{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Benefits */}
      <section className="py-24 w-full bg-white relative text-gray-800 overflow-hidden">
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
        <div className="main-container">
          <div className="mb-16 text-center">
            <div className="flex justify-center mb-6">
              <SectionBadge emoji="🎁" label="Your Internship Benefits" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">Your MaxGroo <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Benefits</span></h2>
            <p className="mt-3 text-muted-foreground text-base md:text-lg">Everything you gain during the program, from mentorship to measurable career credibility.</p>
          </div>
          <BentoGrid>
            {BENEFITS.map((b, i) => {
              const color = getCardColor(i + 20);
              const iconStyles = [
                { bg: "bg-red-100 dark:bg-red-500/20", text: "text-red-500" },
                { bg: "bg-blue-100 dark:bg-blue-500/20", text: "text-blue-500" },
                { bg: "bg-green-100 dark:bg-green-500/20", text: "text-green-500" },
                { bg: "bg-yellow-100 dark:bg-yellow-500/20", text: "text-yellow-500" },
                { bg: "bg-purple-100 dark:bg-purple-500/20", text: "text-purple-500" },
                { bg: "bg-orange-100 dark:bg-orange-500/20", text: "text-orange-500" },
                { bg: "bg-pink-100 dark:bg-pink-500/20", text: "text-pink-500" },
                { bg: "bg-muted dark:bg-white/10", text: "text-muted-foreground dark:text-white/70" },
              ];
              const style = iconStyles[(i + 4) % iconStyles.length];
              return (
                <div key={i} className={b.size}>
                  <Card3D colorData={color} className="h-full min-h-[200px]">
                    <div className={`mb-4 w-fit rounded-lg ${style.bg} p-2`}>
                      <b.icon className={`size-6 ${style.text}`} aria-hidden="true" />
                    </div>
                    <h3 className="font-poppins font-semibold text-2xl mb-2">{b.title}</h3>
                    <p className="text-muted-foreground">{b.desc}</p>
                  </Card3D>
                </div>
              );
            })}
          </BentoGrid>
        </div>
      </section>

      <CareerSection />

    </div>
  );
}
