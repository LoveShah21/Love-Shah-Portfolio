"use client";

import { motion } from "framer-motion";
import SkillsArchitecture from "@/components/ui/skills-architecture";
import { SKILLS } from "@/lib/data";
import { Activity, CheckCircle2, Code2, Cloud, Database, FlaskConical, GraduationCap, Laptop, Smartphone, ShieldCheck, Target, Wrench } from "lucide-react";

const SECTION_META = [
    { icon: Code2, accent: "blue", title: "Languages" },
    { icon: Laptop, accent: "teal", title: "Frontend" },
    { icon: Database, accent: "indigo", title: "Backend" },
    { icon: Smartphone, accent: "pink", title: "Mobile" },
    { icon: Database, accent: "emerald", title: "Databases" },
    { icon: Cloud, accent: "sky", title: "DevOps & CI/CD" },
    { icon: Cloud, accent: "cyan", title: "Cloud & Integrations" },
    { icon: ShieldCheck, accent: "rose", title: "Security" },
    { icon: Activity, accent: "violet", title: "Observability" },
    { icon: FlaskConical, accent: "amber", title: "Testing" },
    { icon: Wrench, accent: "lime", title: "Tools & Platforms" },
    { icon: GraduationCap, accent: "orange", title: "Coursework" },
    { icon: Target, accent: "fuchsia", title: "Areas of Interest" },
];

const ACCENT_CLASSES: Record<string, { card: string; icon: string; chip: string }> = {
    blue: { card: "hover:border-blue-500/30", icon: "bg-blue-500/10 border-blue-500/20 text-blue-400", chip: "text-blue-400" },
    teal: { card: "hover:border-teal-500/30", icon: "bg-teal-500/10 border-teal-500/20 text-teal-400", chip: "text-teal-400" },
    indigo: { card: "hover:border-indigo-500/30", icon: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400", chip: "text-indigo-400" },
    pink: { card: "hover:border-pink-500/30", icon: "bg-pink-500/10 border-pink-500/20 text-pink-400", chip: "text-pink-400" },
    emerald: { card: "hover:border-emerald-500/30", icon: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400", chip: "text-emerald-400" },
    sky: { card: "hover:border-sky-500/30", icon: "bg-sky-500/10 border-sky-500/20 text-sky-400", chip: "text-sky-400" },
    cyan: { card: "hover:border-cyan-500/30", icon: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400", chip: "text-cyan-400" },
    rose: { card: "hover:border-rose-500/30", icon: "bg-rose-500/10 border-rose-500/20 text-rose-400", chip: "text-rose-400" },
    violet: { card: "hover:border-violet-500/30", icon: "bg-violet-500/10 border-violet-500/20 text-violet-400", chip: "text-violet-400" },
    amber: { card: "hover:border-amber-500/30", icon: "bg-amber-500/10 border-amber-500/20 text-amber-400", chip: "text-amber-400" },
    lime: { card: "hover:border-lime-500/30", icon: "bg-lime-500/10 border-lime-500/20 text-lime-400", chip: "text-lime-400" },
    orange: { card: "hover:border-orange-500/30", icon: "bg-orange-500/10 border-orange-500/20 text-orange-400", chip: "text-orange-400" },
    fuchsia: { card: "hover:border-fuchsia-500/30", icon: "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400", chip: "text-fuchsia-400" },
};

export default function Skills() {
    return (
        <section className="min-h-screen bg-black text-white py-24 px-4 border-t border-zinc-900 relative flex items-center justify-center">
            {/* Background gradient grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f0f0f_1px,transparent_1px),linear-gradient(to_bottom,#0f0f0f_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

            <div className="max-w-6xl mx-auto w-full relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-16 tracking-tight text-center">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500">
                        Technical Expertise
                    </span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left: Scannable, Grouped Skills Cards (7 columns) */}
                    <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {SKILLS.groups.map((group, index) => {
                            const meta = SECTION_META.find((section) => section.title === group.title) ?? SECTION_META[index] ?? SECTION_META[0];
                            const accent = ACCENT_CLASSES[meta.accent] ?? ACCENT_CLASSES.blue;
                            const Icon = meta.icon;

                            return (
                                <motion.div
                                    key={group.title}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.3) }}
                                    className={`bg-zinc-950/60 border border-zinc-800 rounded-3xl p-6 transition-all duration-300 backdrop-blur-md ${accent.card}`}
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className={`p-2.5 rounded-2xl border ${accent.icon}`}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <h3 className="text-xl font-bold">{group.title}</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2.5">
                                        {group.items.map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 rounded-2xl text-sm font-medium transition-colors flex items-center gap-1.5"
                                            >
                                                <CheckCircle2 className={`w-4 h-4 shrink-0 ${accent.chip}`} />
                                                <span>{skill}</span>
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Right: Technical Architecture Floating Graph (5 columns) */}
                    <div className="lg:col-span-5 flex justify-center w-full relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="w-full flex justify-center items-center h-[450px]"
                        >
                            <SkillsArchitecture />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
