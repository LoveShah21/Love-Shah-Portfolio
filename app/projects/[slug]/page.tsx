import { PROJECTS } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Cpu, ShieldAlert, Award, Server, Database, Code } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
    const { slug } = await params;
    const project = PROJECTS.find((p) => p.slug === slug);

    if (!project || !project.isFeatured) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-black text-white py-24 px-4 relative flex flex-col items-center">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-4xl w-full relative z-10">
                {/* Back Button */}
                <div className="mb-12">
                    <Link href="/#projects">
                        <Button
                            variant="ghost"
                            className="text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full px-5 py-2 cursor-pointer flex items-center gap-2"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back to Works</span>
                        </Button>
                    </Link>
                </div>

                {/* Case Study Header */}
                <div className="border-b border-zinc-900 pb-8 mb-12">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-xs font-bold font-mono tracking-widest text-blue-400 uppercase">
                            Deep-Dive Technical Case Study
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-4">
                        {project.title}
                    </h1>

                    <p className="text-xl text-zinc-400 leading-relaxed font-light">
                        {project.description}
                    </p>
                </div>

                {/* Core Case Study Sections */}
                <div className="space-y-12">
                    {/* section 1: context & problem */}
                    <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-8 backdrop-blur-md">
                        <h2 className="text-xl font-bold font-mono text-blue-400 mb-4 flex items-center gap-2">
                            <Cpu className="w-5 h-5 text-blue-400" />
                            <span>1. Problem Statement & Business Context</span>
                        </h2>
                        <p className="text-zinc-300 text-base leading-relaxed">
                            {project.problem}
                        </p>
                    </div>

                    {/* section 2: engineering challenge & solution */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-red-500/30" />
                            <h3 className="text-lg font-bold font-mono text-red-400 mb-3 flex items-center gap-2">
                                <ShieldAlert className="w-5 h-5 text-red-400" />
                                <span>The Engineering Challenge</span>
                            </h3>
                            <p className="text-zinc-400 text-sm leading-relaxed">
                                {project.challenges}
                            </p>
                        </div>

                        <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-green-500/30" />
                            <h3 className="text-lg font-bold font-mono text-green-400 mb-3 flex items-center gap-2">
                                <Award className="w-5 h-5 text-green-400" />
                                <span>The Production Solution</span>
                            </h3>
                            <p className="text-zinc-400 text-sm leading-relaxed">
                                {project.solution}
                            </p>
                        </div>
                    </div>

                    {/* section 3: system architecture */}
                    <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-8 backdrop-blur-md">
                        <h2 className="text-xl font-bold font-mono text-blue-400 mb-4 flex items-center gap-2">
                            <Server className="w-5 h-5 text-blue-400" />
                            <span>2. Systems & Architectural Topologies</span>
                        </h2>
                        <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 font-mono">
                            {project.architectureDescription}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs font-mono text-zinc-300"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* section 4: performance metrics widgets */}
                    <div>
                        <h2 className="text-xl font-bold font-mono text-blue-400 mb-6 flex items-center gap-2">
                            <Database className="w-5 h-5 text-blue-400" />
                            <span>3. Benchmark Performance & Load Testing Results</span>
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {project.performanceNumbers?.map((metric, i) => {
                                const parts = metric.split(" achieved via ");
                                const displayValue = parts[0];
                                return (
                                    <div
                                        key={i}
                                        className="bg-zinc-950/60 border border-zinc-800 rounded-3xl p-6 text-center shadow-xl hover:border-zinc-700 transition-colors"
                                    >
                                        <span className="text-3xl font-black text-white block mb-2 font-mono">
                                            {displayValue.split(" under ")[0].split(" rate ")[0].split(" rate")[0].split(" execute ")[0].split(" latency ")[0].split(" processes ")[0].split(" accuracy ")[0]}
                                        </span>
                                        <p className="text-xs text-zinc-400 font-mono leading-relaxed">
                                            {metric}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* section 5: action links */}
                    <div className="flex justify-center gap-6 pt-10">
                        {project.github && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                                <Button className="rounded-full px-8 py-6 text-base font-semibold bg-white hover:bg-zinc-200 text-black border border-white cursor-pointer flex items-center justify-center gap-2">
                                    <Code className="w-5 h-5" />
                                    <span>Browse Repository</span>
                                </Button>
                            </a>
                        )}

                        {project.live && (
                            <a href={project.live} target="_blank" rel="noopener noreferrer">
                                <Button
                                    variant="outline"
                                    className="rounded-full px-8 py-6 text-base font-semibold border-zinc-700 hover:border-white bg-transparent hover:bg-zinc-900 text-white cursor-pointer flex items-center justify-center gap-2"
                                >
                                    <ArrowLeft className="w-5 h-5 rotate-180" />
                                    <span>Access Production Demo</span>
                                </Button>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
