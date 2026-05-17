"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Code2,
    Palette,
    BarChart3,
    Smartphone,
    Globe2,
    Rocket,
    ArrowRight,
    Sparkles
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardFlip } from "@/components/ui/card-flip";

const services = [
    {
        title: "Tech Solutions",
        desc: "Engineering excellence for the modern web, from AI agents to SaaS scaling.",
        icon: Code2,
        iconBG: "bg-blue-100 dark:bg-blue-500/20",
        iconColor: "text-blue-500",
        features: ["Full Stack Dev", "AI Integration", "SaaS Scaling"]
    },
    {
        title: "Creative Design",
        desc: "Visual storytelling that connects brands with people through premium UI/UX.",
        icon: Palette,
        iconBG: "bg-purple-100 dark:bg-purple-500/20",
        iconColor: "text-purple-500",
        features: ["UI/UX Design", "Branding", "Canva Assets"]
    },
    {
        title: "Business Growth",
        desc: "Strategic consulting and marketing to turn your vision into a market leader.",
        icon: Rocket,
        iconBG: "bg-emerald-100 dark:bg-emerald-500/20",
        iconColor: "text-emerald-500",
        features: ["Growth Consulting", "Digital Marketing", "Content Strategy"]
    },
    {
        title: "Multimedia",
        desc: "Engaging video and visual content that captures attention in seconds.",
        icon: Sparkles,
        iconBG: "bg-rose-100 dark:bg-rose-500/20",
        iconColor: "text-rose-500",
        features: ["Video Editing", "Motion Graphics", "Social Assets"]
    }
];

const PremiumServicesMatrix = () => {
    return (
        <section className="w-full py-32 bg-slate-50 dark:bg-black/95 px-6 relative overflow-hidden">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/5 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col items-center text-center space-y-6 mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <Badge variant="outline" className="px-4 py-2 rounded-full border-blue-500/20 bg-blue-500/5 text-blue-500 font-black uppercase tracking-widest text-[10px]">
                            <Sparkles className="w-3 h-3 mr-2 inline" />
                            Our Expertise
                        </Badge>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white"
                    >
                        Solutions for the <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 italic pr-2 pb-1">Digital Age.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl font-medium"
                    >
                        We combine strategy, design, and engineering to build digital products that people love to use.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex justify-center"
                        >
                            <CardFlip
                                title={service.title}
                                subtitle="Explore solutions"
                                description={service.desc}
                                features={service.features}
                            />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default PremiumServicesMatrix;
