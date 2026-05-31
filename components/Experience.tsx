"use client";

import { motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";
import { Briefcase, Calendar, Sparkles } from "lucide-react";

interface ExperienceItem {
    company: string;
    role: string;
    period: string;
    bullets: string[];
}

interface BadgeStyle {
    text: string;
    bg: string;
}

export default function Experience() {
    // Custom CSS badging based on company
    const getBadgeStyle = (company: string): BadgeStyle => {
        switch (company.toLowerCase()) {
            case "aqua overseas":
                return {
                    text: "AO",
                    bg: "bg-blue-600/10 border-blue-500/20 text-blue-400",
                };
            case "aws virtual program":
                return {
                    text: "AWS",
                    bg: "bg-orange-600/10 border-orange-500/20 text-orange-400",
                };
            case "deloitte australia":
                return {
                    text: "D.",
                    bg: "bg-green-600/10 border-green-500/20 text-green-400",
                };
            default:
                return {
                    text: "EXP",
                    bg: "bg-zinc-600/10 border-zinc-500/20 text-zinc-400",
                };
        }
    };

    return (
        <section className="bg-black text-white py-24 px-4 border-t border-zinc-900 relative">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-16 text-center tracking-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500">
                        Professional Journey
                    </span>
                </h2>

                <div className="relative">
                    {/* Vertical line through timeline (hidden on small screen, visible on md) */}
                    <div className="absolute left-1/2 top-4 bottom-4 w-[1px] bg-zinc-800 transform -translate-x-1/2 hidden md:block" />

                    {EXPERIENCE.map((exp, index) => {
                        const isEven = index % 2 === 0;
                        const badge = getBadgeStyle(exp.company);

                        return (
                            <div
                                key={index}
                                className={`grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 last:mb-0 relative items-start`}
                            >
                                {/* Left Side (Even: Card, Odd: Time Info) */}
                                <div className={`order-2 ${isEven ? "md:order-1" : "md:order-2"}`}>
                                    {isEven ? (
                                        // Experience Card (Left)
                                        <ExperienceCard exp={exp} badge={badge} />
                                    ) : (
                                        // Empty/Timeline Date Spacer (Right/Left depending on isEven)
                                        <TimelineDate exp={exp} badge={badge} alignment="right" />
                                    )}
                                </div>

                                {/* Center Node (Only visible on md screens) */}
                                <div className="absolute left-1/2 transform -translate-x-1/2 top-6 z-20 hidden md:flex items-center justify-center">
                                    <div className="w-10 h-10 rounded-full bg-zinc-950 border-2 border-zinc-800 flex items-center justify-center shadow-lg group-hover:border-blue-500 transition-colors">
                                        <Briefcase className="w-4 h-4 text-zinc-400" />
                                    </div>
                                </div>

                                {/* Right Side (Even: Time Info, Odd: Card) */}
                                <div className={`order-1 ${isEven ? "md:order-2" : "md:order-1"}`}>
                                    {isEven ? (
                                        <TimelineDate exp={exp} badge={badge} alignment="left" />
                                    ) : (
                                        <ExperienceCard exp={exp} badge={badge} />
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

// Sub-component for Date and Company Summary
function TimelineDate({
    exp,
    badge,
    alignment,
}: {
    exp: ExperienceItem;
    badge: BadgeStyle;
    alignment: "left" | "right";
}) {
    return (
        <motion.div
            initial={{ opacity: 0, x: alignment === "left" ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col ${
                alignment === "left" ? "md:items-start text-left md:pl-10" : "md:items-end text-left md:text-right md:pr-10"
            } justify-center h-full pt-4`}
        >
            <div className="flex items-center gap-3 mb-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono border ${badge.bg}`}>
                    {badge.text}
                </span>
                <span className="text-zinc-500 font-medium flex items-center gap-1.5 text-sm">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                </span>
            </div>
            <h3 className="text-2xl font-black text-white">{exp.company}</h3>
        </motion.div>
    );
}

// Sub-component for Detailed Experience Card
function ExperienceCard({ exp, badge }: { exp: ExperienceItem; badge: BadgeStyle }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="bg-zinc-950/80 border border-zinc-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden group hover:border-zinc-700 transition-all duration-300 backdrop-blur-md"
        >
            {/* Top border glowing highlight */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-blue-500/20 to-indigo-500/20 group-hover:from-blue-500/40 group-hover:to-indigo-500/40 transition-colors" />

            {/* Mobile Header (hidden on md+) */}
            <div className="flex items-center gap-3 mb-4 md:hidden">
                <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono border ${badge.bg}`}>
                    {badge.text}
                </span>
                <span className="text-zinc-500 font-medium flex items-center gap-1 text-xs">
                    <Calendar className="w-3 h-3" />
                    {exp.period}
                </span>
            </div>
            <h4 className="text-sm md:hidden font-black text-zinc-400 mb-2">{exp.company}</h4>

            {/* Role Header */}
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-500/70" />
                    {exp.role}
                </h3>
            </div>

            {/* Bullet List */}
            <ul className="space-y-3.5 text-zinc-400 text-sm sm:text-base leading-relaxed">
                {exp.bullets.map((bullet: string, i: number) => (
                    <li key={i} className="flex gap-2.5 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500/70 shrink-0 mt-2" />
                        <span>{bullet}</span>
                    </li>
                ))}
            </ul>
        </motion.div>
    );
}
