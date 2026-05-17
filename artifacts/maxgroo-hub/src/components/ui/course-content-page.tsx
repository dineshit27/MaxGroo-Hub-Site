import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { EventCountdownCard } from "@/components/ui/event-countdown-card";

import { SectionBadge } from "@/components/ui/section-badge";

type ProfileSection = "#about" | "#experience" | "#contact";

interface ProfileData {
  cover: string;
  avatar: string;
  name: string;
  title: string;
  about: string;
  experience: Array<{
    year: string;
    title: string;
    desc: string;
  }>;
  contact: [string, string, string];
}

const PROFILE_CARDS: ProfileData[] = [
  {
  cover:
    "https://images.unsplash.com/photo-1549068106-b024baf5062d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=934&q=80",
  avatar:
    "https://images.unsplash.com/photo-1549068106-b024baf5062d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=934&q=80",
  name: "William Rocheald",
  title: "UI Developer",
  about:
    "Whatever tattooed stumptown art party sriracha gentrify hashtag intelligentsia readymade schlitz brooklyn disrupt.",
  experience: [
    {
      year: "2014",
      title: "Front-end Developer at JotForm",
      desc: "Disrupt stumptown retro everyday carry unicorn.",
    },
    {
      year: "2016",
      title: "UI Developer at GitHub",
      desc: "Developed new conversion funnels and disrupt.",
    },
    {
      year: "2018",
      title: "Illustrator at Google",
      desc: "Onboarding illustrations for App.",
    },
    {
      year: "2020",
      title: "Full-Stack Developer at CodePen",
      desc: "Responsible for the encomposing brand expreience.",
    },
  ],
  contact: [
    "Algonquin Rd, Three Oaks Vintage, MI, 49128",
    "(269) 756-9809",
    "william@rocheald.com",
  ],
  },
  {
    cover:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=934&q=80",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=934&q=80",
    name: "Sophia Bennett",
    title: "Product Designer",
    about:
      "Design systems, UX research, and delightful interfaces built for fast-moving teams.",
    experience: [
      { year: "2015", title: "Product Designer at Figma", desc: "Created scalable design workflows." },
      { year: "2018", title: "Design Lead at Stripe", desc: "Built cohesive product experiences." },
      { year: "2021", title: "Creative Director at Linear", desc: "Led brand and product direction." },
    ],
    contact: ["Brooklyn, NY", "(212) 555-0198", "sophia@studio.com"],
  },
  {
    cover:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=934&q=80",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=934&q=80",
    name: "Marcus Lee",
    title: "Frontend Engineer",
    about:
      "Performance-focused frontend engineering with a taste for elegant interactions and clean architecture.",
    experience: [
      { year: "2016", title: "Frontend Engineer at GitLab", desc: "Shipped reusable UI building blocks." },
      { year: "2019", title: "Staff Engineer at Notion", desc: "Optimized product performance and DX." },
      { year: "2022", title: "Lead Engineer at Vercel", desc: "Built fast, scalable web interfaces." },
    ],
    contact: ["Austin, TX", "(737) 555-0142", "marcus@web.dev"],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

function ProfileCard({ profile }: { profile: ProfileData }) {
  const [activeSection, setActiveSection] = useState<ProfileSection>("#about");

  const sectionHeightClass =
    activeSection === "#experience"
      ? "min-h-[550px]"
      : activeSection === "#contact"
        ? "min-h-[430px]"
        : "min-h-[450px]";

  const socialIcons = [
    {
      href: "#",
      viewBox: "0 0 24 24",
      path: "M15.997 3.985h2.191V.169C17.81.117 16.51 0 14.996 0c-3.159 0-5.323 1.987-5.323 5.639V9H6.187v4.266h3.486V24h4.274V13.267h3.345l.531-4.266h-3.877V6.062c.001-1.233.333-2.077 2.051-2.077z",
    },
    {
      href: "#",
      viewBox: "0 0 512 512",
      path: "M512 97.248c-19.04 8.352-39.328 13.888-60.48 16.576 21.76-12.992 38.368-33.408 46.176-58.016-20.288 12.096-42.688 20.64-66.56 25.408C411.872 60.704 384.416 48 354.464 48c-58.112 0-104.896 47.168-104.896 104.992 0 8.32.704 16.32 2.432 23.936-87.264-4.256-164.48-46.08-216.352-109.792-9.056 15.712-14.368 33.696-14.368 53.056 0 36.352 18.72 68.576 46.624 87.232-16.864-.32-33.408-5.216-47.424-12.928v1.152c0 51.008 36.384 93.376 84.096 103.136-8.544 2.336-17.856 3.456-27.52 3.456-6.72 0-13.504-.384-19.872-1.792 13.6 41.568 52.192 72.128 98.08 73.12-35.712 27.936-81.056 44.768-130.144 44.768-8.608 0-16.864-.384-25.12-1.44C46.496 446.88 101.6 464 161.024 464c193.152 0 298.752-160 298.752-298.688 0-4.64-.16-9.12-.384-13.568 20.832-14.784 38.336-33.248 52.608-54.496z",
    },
    {
      href: "#",
      viewBox: "0 0 512 512",
      path: "M301 256c0 24.852-20.148 45-45 45s-45-20.148-45-45 20.148-45 45-45 45 20.148 45 45zm0 0M332 120H180c-33.086 0-60 26.914-60 60v152c0 33.086 26.914 60 60 60h152c33.086 0 60-26.914 60-60V180c0-33.086-26.914-60-60-60zm-76 211c-41.355 0-75-33.645-75-75s33.645-75 75-75 75 33.645 75 75-33.645 75-75 75zm86-146c-8.285 0-15-6.715-15-15s6.715-15 15-15 15 6.715 15 15-6.715 15-15 15zm0 0M377 0H135C60.562 0 0 60.563 0 135v242c0 74.438 60.563 135 135 135h242c74.438 0 135-60.563 135-135V135C512 60.562 451.437 0 377 0zm45 332c0 49.625-40.375 90-90 90H180c-49.625 0-90-40.375-90-90V180c0-49.625 40.375-90 90-90h152c49.625 0 90 40.375 90 90zm0 0",
    },
    {
      href: "#",
      viewBox: "0 0 24 24",
      path: "M23.994 24v-.001H24v-8.802c0-4.306-.927-7.623-5.961-7.623-2.42 0-4.044 1.328-4.707 2.587h-.07V7.976H8.489v16.023h4.97v-7.934c0-2.089.396-4.109 2.983-4.109 2.549 0 2.587 2.384 2.587 4.243V24zM.396 7.977h4.976V24H.396zM2.882 0C1.291 0 0 1.291 0 2.882s1.291 2.909 2.882 2.909 2.882-1.318 2.882-2.909A2.884 2.884 0 002.882 0z",
    },
  ];

  return (
    <motion.div
      variants={itemVariants}
      className={`relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[10px] border border-border/40 bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.2)] backdrop-blur ${sectionHeightClass}`}
    >
      <div className="relative flex h-full flex-col text-[#2b2c48]">
        <div className="relative flex h-[200px] w-full flex-shrink-0 transition-all duration-300">
          <div
            className="absolute left-0 top-[-20%] h-[160px] w-full scale-[1.2] bg-cover bg-center blur-[30px] transition-all duration-500"
            style={{ backgroundImage: `url(${profile.cover})` }}
          />
          <img
            className="absolute bottom-0 left-1/2 h-[100px] w-[100px] -translate-x-1/2 translate-y-[-64px] rounded-full object-cover shadow-[0_8px_8px_rgba(0,0,0,0.2)] transition-all duration-300"
            src={profile.avatar}
            alt="avatar"
          />
          <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-[-10px] flex-col items-center text-center transition-all duration-300">
            <h1 className="whitespace-nowrap text-[22px] font-bold leading-none transition-all duration-300">
              {profile.name}
            </h1>
            <h2 className="mt-0.5 whitespace-nowrap text-[11px] font-medium uppercase tracking-[1.5px] text-[#2b2c48]/70 transition-all duration-300">
              {profile.title}
            </h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pb-4 pt-0">
          <div className={activeSection === "#about" ? "block" : "hidden"}>
            <div className="card-content px-0 pb-6 pt-0">
              <div className="mb-2 text-[13px] font-bold text-[#2b2c48]">ABOUT</div>
              <p className="text-[14px] font-normal leading-[1.6] text-[#636b6f]">{profile.about}</p>
            </div>
            <div className="flex items-center pb-0">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[rgba(93,133,193,0.05)] text-[#8797a1] transition-colors duration-300 last:mr-0 hover:text-[#636b6f]"
                >
                  <svg viewBox={social.viewBox} xmlns="http://www.w3.org/2000/svg" className="block w-4 fill-[rgb(165,181,206)] transition-colors duration-300">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className={activeSection === "#experience" ? "block" : "hidden"}>
            <div className="card-content px-0 pb-6 pt-0">
              <div className="mb-2 text-[13px] font-bold text-[#2b2c48]">WORK EXPERIENCE</div>
              <div className="relative mt-8">
                <div className="absolute left-[42px] top-0 h-full w-[2px] bg-gradient-to-t from-[rgba(134,214,243,0)] to-[#516acc]" />
                {profile.experience.map((job) => (
                  <div key={job.year} className="relative z-[1] pb-[30px] pl-[60px] pr-5 last:pb-[5px]">
                    <div className="absolute left-[37px] top-0 h-2 w-2 rounded-full border-2 border-white bg-[#516acc]" />
                    <div className="text-[14px] font-medium text-[#2b2c48]">{job.title}</div>
                    <div className="text-[13px] font-normal leading-[1.5] text-[#6f6f7b]">{job.desc}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#6f6f7b]/70">{job.year}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={activeSection === "#contact" ? "block" : "hidden"}>
            <div className="card-content px-0 pb-4 pt-0">
              <div className="mb-2 text-[13px] font-bold text-[#2b2c48]">CONTACT</div>
              <div className="mt-5 space-y-4">
                <div className="flex items-center gap-3 text-[13px] leading-[1.6] text-[#6f6f7b]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="min-h-[34px] w-[30px] shrink-0 border-r border-[#dfe2ec] pr-3">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {profile.contact[0]}
                </div>
                <div className="flex items-center gap-3 text-[13px] leading-[1.6] text-[#6f6f7b]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="min-h-[34px] w-[30px] shrink-0 border-r border-[#dfe2ec] pr-3">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  {profile.contact[1]}
                </div>
                <div className="flex items-center gap-3 text-[13px] leading-[1.6] text-[#6f6f7b]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="min-h-[34px] w-[30px] shrink-0 border-r border-[#dfe2ec] pr-3">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="M22 6l-10 7L2 6" />
                  </svg>
                  {profile.contact[2]}
                </div>
                <button className="contact-me mt-6 w-full rounded-[5px] border-0 bg-[linear-gradient(to_right,rgba(83,200,239,0.8)_0%,rgba(81,106,204,0.8)_96%)] px-4 py-3 text-sm font-medium text-white shadow-[0_4px_6px_rgba(0,0,0,0.15)] transition hover:opacity-90">
                  WORK TOGETHER
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto flex bg-white">
          {([
            { label: "ABOUT", section: "#about" },
            { label: "EXPERIENCE", section: "#experience" },
            { label: "CONTACT", section: "#contact" },
          ] as const).map((tab) => (
            <button
              key={tab.section}
              type="button"
              onClick={() => setActiveSection(tab.section)}
              className={`flex-1 select-none border-0 border-b-[3px] px-1 py-[15px] text-[13px] font-medium outline-0 transition duration-300 ${
                activeSection === tab.section
                  ? "border-b-[#8a84ff] bg-[linear-gradient(to_bottom,rgba(127,199,231,0)_0%,rgba(207,204,255,0.2)_44%,rgba(211,226,255,0.4)_100%)] text-[#2b2c48]"
                  : "border-b-transparent text-[#5c5c6d] hover:border-b-[#8a84ff] hover:bg-[linear-gradient(to_bottom,rgba(127,199,231,0)_0%,rgba(207,204,255,0.2)_44%,rgba(211,226,255,0.4)_100%)] hover:text-[#2b2c48]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function CourseContentPage() {
  return (
    <section className="relative overflow-hidden bg-background py-16 lg:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-foreground/[0.035] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-foreground/[0.025] blur-[120px]" />
      </div>

      <div className="relative px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <SectionBadge emoji="👨‍🏫" label="Expert Guidance" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white md:text-5xl">
              Meet Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Mentors</span>
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-base text-muted-foreground md:text-lg">
              Expert guidance from industry veterans to help you excel and build a successful career.
            </p>
          </div>

          <motion.div variants={containerVariants} initial="hidden" animate="visible">
              <div className="grid gap-8 lg:grid-cols-3">
                {PROFILE_CARDS.map((profile) => (
                  <ProfileCard key={profile.name} profile={profile} />
                ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default CourseContentPage;
