"use client";

import { motion } from "framer-motion";
import SkillsArchitecture from "@/components/ui/skills-architecture";
import { SKILLS } from "@/lib/data";
import { Code2, Laptop, Database, CheckCircle2 } from "lucide-react";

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

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Left: Scannable, Grouped Skills Cards (7 columns) */}
                    <div className="lg:col-span-7 space-y-6">
                        {/* Languages Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="bg-zinc-950/60 border border-zinc-800 rounded-3xl p-6 hover:border-blue-500/30 transition-all duration-300 backdrop-blur-md"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                                    <Code2 className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-bold">Languages</h3>
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                                {SKILLS.languages.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 rounded-2xl text-sm font-medium transition-colors flex items-center gap-1.5"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                                        <span>{skill}</span>
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Web & Frontend Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-zinc-950/60 border border-zinc-800 rounded-3xl p-6 hover:border-teal-500/30 transition-all duration-300 backdrop-blur-md"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2.5 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                                    <Laptop className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-bold">Web & Frontend</h3>
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                                {SKILLS.frontend.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 rounded-2xl text-sm font-medium transition-colors flex items-center gap-1.5"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                                        <span>{skill}</span>
                                    </span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Backend & Infra Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-zinc-950/60 border border-zinc-800 rounded-3xl p-6 hover:border-indigo-500/30 transition-all duration-300 backdrop-blur-md"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-2.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                                    <Database className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-bold">Backend & Infrastructure</h3>
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                                {SKILLS.backend.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 rounded-2xl text-sm font-medium transition-colors flex items-center gap-1.5"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                                        <span>{skill}</span>
                                    </span>
                                ))}
                            </div>
                        </motion.div>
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
