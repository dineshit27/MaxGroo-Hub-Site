import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Code, Palette, Megaphone, GraduationCap, Briefcase } from "lucide-react";
import { CheckItemText } from "@/components/marketing/pricing-sections/base-components/pricing-tier-card";
import { SectionBadge } from "@/components/ui/section-badge";
import { MdTaskAlt as TaskAltIcon } from "react-icons/md";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
    {
        id: "tech",
        icon: <Code className="h-7 w-7 text-green-500" />,
        iconBg: "bg-green-500/10",
        iconColor: "text-green-500",
        title: "Tech Solutions",
        desc: "From full-stack development to AI integration, we build robust, scalable technical architectures tailored to your needs.",
        items: [
            "Web Development (Full Stack, Java, Python)",
            "Mobile App Development (Android, iOS)",
            "AI/ML Automation & Integration",
            "IoT System & Embedded",
            "UI/UX Design & Prototyping",
            "Student Project Development",
        ],
        img: "https://i.pinimg.com/1200x/3e/9f/87/3e9f8723935d9187425b6f4349976e0e.jpg",
    },
    {
        id: "design",
        icon: <Palette className="h-7 w-7 text-blue-500" />,
        iconBg: "bg-blue-500/10",
        iconColor: "text-blue-500",
        title: "Creative Design",
        desc: "Stunning aesthetics that capture attention and communicate intent, from branding to cinematic video editing.",
        items: [
            "Graphic Designing",
            "Logo & Business Cards",
            "Video & Photo Editing",
            "Brand Identity Design",
            "Social Media Post",
        ],
        img: "https://i.pinimg.com/1200x/9a/0f/ae/9a0fae6e5920dee70b93c4f43787d5d1.jpg",
    },
    {
        id: "growth",
        icon: <Megaphone className="h-7 w-7 text-purple-500" />,
        iconBg: "bg-purple-500/10",
        iconColor: "text-purple-500",
        title: "Business Growth",
        desc: "Strategic marketing and data-driven consulting to turn your digital presence into a measurable success story.",
        items: [
            "SEO Optimization",
            "Social Media Marketing",
            "Branding & Promotions",
            "E-commerce Development",
            "Digital & E-mail Marketing",
            "Lead Generation",
        ],
        img: "https://i.pinimg.com/1200x/21/25/e4/2125e4d36ef29be35bc63ca151092d38.jpg",
    },
    {
        id: "studentverse",
        icon: <GraduationCap className="h-7 w-7 text-amber-500" />,
        iconBg: "bg-amber-500/10",
        iconColor: "text-amber-500",
        title: "MG StudentVerse",
        desc: "Student-first programs that bridge academics and industry with real-world outcomes.",
        items: [
            "Final Year Projects",
            "Project Mentorship",
            "Internship Programs",
            "Skill Development Programs",
            "Campus Ambassador Program",
            "Profile/Resume Building",
            "Freelance Opportunities",
            "Startup Support",
            <span className="inline-flex items-center gap-2">
                Job & Internship Updates
                <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-700">
                    Free
                </span>
            </span>,
        ],
        img: "https://i.pinimg.com/1200x/3a/dc/c2/3adcc2a791d304e96fc27ed1582f1457.jpg",
    },
    {
        id: "freelanceverse",
        icon: <Briefcase className="h-7 w-7 text-rose-500" />,
        iconBg: "bg-rose-500/10",
        iconColor: "text-rose-500",
        title: "MG FreelanceVerse",
        desc: "Tools and community to help freelancers win work, collaborate, and grow sustainably.",
        items: [
            "Freelance Project Marketplace",
            "Client Hiring Platform",
            <span className="inline-flex items-center gap-2">
                Freelancer Community
                <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-rose-700">
                    Free
                </span>
            </span>,
            "Collaboration Rooms",
            "Client Excel Access",
            "LinkedIn Growth Support",
            "Contract and Proposal Templates",
            "Affiliate Programs",
        ],
        img: "https://i.pinimg.com/1200x/14/35/5e/14355e27d7b8d4c9e92cbd9bda67bdf8.jpg",
    },
];

export const FeaturesAlternatingLayout01 = () => {
    const archRef = useRef<HTMLDivElement>(null);
    const rightColRef = useRef<HTMLDivElement>(null);
    const mobileRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!archRef.current || !rightColRef.current) return;

        const arch = archRef.current;
        const rightCol = rightColRef.current;

        // Scope all selectors to the arch container
        const leftPanels = Array.from(arch.querySelectorAll<HTMLDivElement>(".exp-left-panel"));
        // img-wrappers are rendered in DOM order: [tech, design, growth]
        // tech = index 0 in DOM, has highest zIndex (SECTIONS.length), sits on TOP
        const imgWrappers = Array.from(rightCol.querySelectorAll<HTMLDivElement>(".exp-img-wrapper"));

        const n = SECTIONS.length;

        const mm = gsap.matchMedia();

        mm.add("(min-width: 769px)", () => {
            // Set initial clip — all images fully visible (no clip at all)
            gsap.set(imgWrappers, { clipPath: "inset(0% 0% 0% 0%)" });

            // Pin the right column for the full scroll duration of the arch
            ScrollTrigger.create({
                trigger: arch,
                start: "top top",
                end: "bottom bottom",
                pin: rightCol,
                pinSpacing: false,
            });

            // For each step i → wipe imgWrappers[i] (clip from bottom=0% to bottom=100%)
            // when leftPanels[i+1] scrolls into view
            for (let i = 0; i < n - 1; i++) {
                const wrapperToWipe = imgWrappers[i]; // tech (i=0), then design (i=1)
                const triggerPanel = leftPanels[i + 1]; // design panel, then growth panel

                gsap.to(wrapperToWipe, {
                    clipPath: "inset(0% 0% 100% 0%)",
                    ease: "none",
                    scrollTrigger: {
                        trigger: triggerPanel,
                        start: "top 75%",
                        end: "top 25%",
                        scrub: true,
                    },
                });
            }
        });

        mm.add("(max-width: 768px)", () => {
            if (!mobileRef.current) return;
            const mobileWrappers = Array.from(
                mobileRef.current.querySelectorAll<HTMLDivElement>(".exp-mobile-wrapper")
            );
            mobileWrappers.forEach((wrapper) => {
                const img = wrapper.querySelector("img");
                if (!img) return;
                // Make the img taller than its container so there's room to shift
                gsap.set(img, { height: "130%", top: "-15%", position: "absolute", width: "100%" });
                gsap.fromTo(
                    img,
                    { y: "-15%" },
                    {
                        y: "15%",
                        ease: "none",
                        scrollTrigger: {
                            trigger: wrapper,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    }
                );
            });
        });

        return () => mm.revert();
    }, []);

    return (
        <section className="relative isolate bg-white w-full font-poppins overflow-hidden text-gray-800">
            <div
                aria-hidden="true"
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    backgroundImage: `
                        repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
                        repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
                        radial-gradient(circle at 20px 20px, rgba(55, 65, 81, 0.12) 2px, transparent 2px),
                        radial-gradient(circle at 40px 40px, rgba(55, 65, 81, 0.12) 2px, transparent 2px)
                    `,
                    backgroundSize: "40px 40px, 40px 40px, 40px 40px, 40px 40px",
                }}
            />
            <div className="relative z-10">
            {/* Header */}
            <div className="mx-auto w-full max-w-7xl px-4 md:px-8 pt-16 pb-12">
                <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
                    <div className="flex justify-center mb-4">
                        <SectionBadge emoji="⚡" label="Our Expertise" />
                    </div>
                    <h2 className="mt-3 text-4xl md:text-5xl font-black text-slate-900 dark:text-white font-poppins">
                        Services That Make{" "}
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">
                            Impact
                        </span>
                    </h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 md:mt-5 md:text-xl">
                        We build digital products people love and businesses thrive on.
                    </p>
                </div>
            </div>

            {/* ── Desktop layout ─────────────────────────────────────────── */}
            <div
                ref={archRef}
                className="hidden md:flex border-t border-slate-100 dark:border-white/5 mx-auto w-full max-w-7xl px-4 md:px-8 gap-16 lg:gap-24"
            >
                {/* LEFT: scrolling text panels — each is exactly 100vh tall */}
                <div className="w-1/2 flex-shrink-0">
                    {SECTIONS.map((s) => (
                        <div
                            key={s.id}
                            className="exp-left-panel flex flex-col justify-center"
                            style={{ minHeight: "100vh" }}
                        >
                            <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg ${s.iconBg}`}>
                                {s.icon}
                            </div>
                            <h2 className="mt-5 text-3xl font-semibold text-slate-900 dark:text-white md:text-4xl">
                                {s.title}
                            </h2>
                            <p className="mt-2 text-base text-slate-600 dark:text-slate-300 md:mt-4 md:text-lg">
                                {s.desc}
                            </p>
                            <ul className="mt-8 flex flex-col gap-4 pl-2 md:gap-5 md:pl-4">
                                {s.items.map((feat, i) => (
                                    <CheckItemText
                                        key={typeof feat === "string" ? feat : `feat-${s.id}-${i}`}
                                        size="md"
                                        iconStyle="outlined"
                                        iconClassName={s.iconColor}
                                        text={feat}
                                        icon={TaskAltIcon}
                                    />
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* RIGHT: pinned image stack — same total height as left */}
                <div
                    ref={rightColRef}
                    className="w-1/2 flex-shrink-0 flex items-center justify-center"
                    style={{ height: "100vh" }}
                >
                    {/* Fixed-size image container, centered vertically */}
                    <div className="relative w-full" style={{ aspectRatio: "4/3" }}>
                        {/*
                            DOM order: tech (index 0) → design (index 1) → growth (index 2)
                            z-index:   tech = 3 (top) → design = 2 → growth = 1 (bottom)
                            GSAP wipes tech first, then design, revealing growth last.
                        */}
                        {SECTIONS.map((s, i) => (
                            <div
                                key={s.id}
                                className="exp-img-wrapper absolute inset-0 rounded-2xl overflow-hidden"
                                style={{ zIndex: SECTIONS.length - i }}
                            >
                                <img
                                    src={s.img}
                                    alt={s.title}
                                    className="w-full h-full object-cover"
                                    style={{ objectPosition: "50% 50%" }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Mobile layout ──────────────────────────────────────────── */}
            <div ref={mobileRef} className="md:hidden flex flex-col border-t border-slate-100 dark:border-white/5">
                {SECTIONS.map((s) => (
                    <div key={s.id} className="px-4 py-10 border-b border-slate-100 dark:border-white/5">
                        {/* Image with parallax */}
                        <div className="exp-mobile-wrapper rounded-2xl overflow-hidden mb-8 relative" style={{ aspectRatio: "16/9" }}>
                            <img
                                src={s.img}
                                alt={s.title}
                                className="w-full object-cover"
                                style={{ objectPosition: "50% 50%" }}
                            />
                        </div>
                        {/* Content */}
                        <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${s.iconBg}`}>
                            {s.icon}
                        </div>
                        <h2 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">{s.title}</h2>
                        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{s.desc}</p>
                        <ul className="mt-6 flex flex-col gap-3">
                            {s.items.map((feat) => (
                                <CheckItemText
                                    key={feat}
                                    size="md"
                                    iconStyle="outlined"
                                    iconClassName={s.iconColor}
                                    text={feat}
                                    icon={TaskAltIcon}
                                />
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            </div>
        </section>
    );
};
