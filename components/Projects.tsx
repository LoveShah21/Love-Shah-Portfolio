"use client";

import { motion } from "framer-motion";
import { PROJECTS, ProjectInfo } from "@/lib/data";
import { ExternalLink, Github, Code, Trophy, Cpu, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Projects() {
    const featuredProjects = PROJECTS.filter((p) => p.isFeatured);
    const regularProjects = PROJECTS.filter((p) => !p.isFeatured);

    return (
        <section className="bg-black text-white py-24 px-4 border-t border-zinc-900 relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.03),transparent_70%)] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500">
                            Production Works
                        </span>
                    </h2>
                    <p className="text-zinc-500 max-w-xl mx-auto text-sm sm:text-base">
                        Case studies of systems built for real-world reliability, performance under load, and maintainable software architecture.
                    </p>
                </div>

                {/* Featured Projects (Case Studies) */}
                <div className="space-y-20 mb-24">
                    {featuredProjects.map((project, index) => (
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className="bg-zinc-950/80 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md group hover:border-zinc-700 transition-all duration-300"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-12">
                                {/* Left Side: Core Metadata & Branding (5 cols) */}
                                <div className="lg:col-span-5 p-8 sm:p-10 bg-zinc-900/30 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800">
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                                            <span className="text-xs font-bold font-mono tracking-widest text-blue-400 uppercase">
                                                Featured Case Study
                                            </span>
                                        </div>

                                        <h3 className="text-3xl font-black text-white group-hover:text-blue-400 transition-colors mb-3">
                                            {project.title}
                                        </h3>

                                        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-6">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* Action Links */}
                                    <div className="flex flex-wrap gap-4 items-center mt-6">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
                                            >
                                                <Github className="w-4 h-4" />
                                                <span>Repository</span>
                                            </a>
                                        )}
                                        {project.live && (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                                <span>Live Demo</span>
                                            </a>
                                        )}
                                        <Link href={`/projects/${project.slug}`} className="ml-auto">
                                            <Button
                                                variant="ghost"
                                                className="text-xs font-mono text-blue-400 hover:text-blue-300 hover:bg-transparent p-0 flex items-center gap-1 group/btn cursor-pointer"
                                            >
                                                <span>Read Case Study</span>
                                                <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>

                                {/* Right Side: Technical Specs & Impact (7 cols) */}
                                <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-8">
                                    {/* Problem Section */}
                                    <div>
                                        <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                                            <Cpu className="w-3.5 h-3.5 text-zinc-500" />
                                            <span>The Problem & Context</span>
                                        </h4>
                                        <p className="text-zinc-300 text-sm leading-relaxed font-medium">
                                            {project.problem}
                                        </p>
                                    </div>

                                    {/* Impact / Action Bullets */}
                                    <div>
                                        <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                                            <Trophy className="w-3.5 h-3.5 text-zinc-500" />
                                            <span>Role & SDE Impact</span>
                                        </h4>
                                        <ul className="space-y-3.5 text-zinc-400 text-sm">
                                            {project.roleImpact?.map((bullet, i) => (
                                                <li key={i} className="flex gap-2.5 items-start leading-relaxed">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500/70 shrink-0 mt-2" />
                                                    <span>{bullet}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Architecture & Tech Tags */}
                                    <div className="pt-4 border-t border-zinc-900">
                                        <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                                            <Code className="w-3.5 h-3.5 text-zinc-500" />
                                            <span>Architecture & Tech Stack</span>
                                        </h4>
                                        <p className="text-xs text-zinc-400 font-mono mb-4 leading-relaxed">
                                            {project.architectureDescription}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-mono text-zinc-300"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* More Projects Section (Secondary Grid) */}
                <div>
                    <div className="text-center mb-12">
                        <h3 className="text-2xl font-black mb-2 text-white">More Engineering Works</h3>
                        <p className="text-zinc-500 text-xs sm:text-sm">
                            Additional applications, algorithmic prototypes, and academic project archives.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {regularProjects.map((project) => (
                            <motion.div
                                key={project.slug}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4 }}
                                className="bg-zinc-950/40 border border-zinc-900 p-6 rounded-3xl flex flex-col justify-between group hover:border-zinc-800 hover:bg-zinc-950/80 transition-all duration-300 relative overflow-hidden"
                            >
                                {/* Glowing top line */}
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-blue-500/10 to-indigo-500/10 group-hover:from-blue-500/20 group-hover:to-indigo-500/20 transition-colors" />

                                <div>
                                    <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2">
                                        {project.title}
                                    </h4>
                                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-1.5 mt-auto">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2 py-0.5 bg-zinc-900/60 border border-zinc-900 rounded-md text-[10px] font-mono text-zinc-400"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
