"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/lib/data";
import {
    TextRevealCard,
    TextRevealCardDescription,
    TextRevealCardTitle,
} from "@/components/ui/text-reveal-card";
import { FileDown, ShieldAlert, Cpu, Database, Server } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
    const handleDownloadResume = async () => {
        try {
            const response = await fetch('/resume.pdf');
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'Love_Shah_Resume.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading resume:', error);
        }
    };

    return (
        <section className="min-h-screen bg-black text-white py-24 px-4 relative flex items-center justify-center border-t border-zinc-900">
            {/* Subtle background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05),transparent_60%)] pointer-events-none" />

            <div className="max-w-6xl mx-auto w-full relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-16 tracking-tight text-center">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500">
                        About Me
                    </span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
                    {/* Left: Engineering Core Principles (Terminal Style Card) */}
                    <div className="lg:col-span-5 bg-zinc-950/80 border border-zinc-800 rounded-3xl p-8 backdrop-blur-md shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                        
                        <div className="flex gap-1.5 mb-6">
                            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                            <span className="text-xs text-zinc-500 ml-2 font-mono">love-shah ~ core_principles.sh</span>
                        </div>

                        <h3 className="text-xl font-bold mb-6 font-mono text-blue-400 flex items-center gap-2">
                            <span>$ cat principles.json</span>
                        </h3>

                        <div className="space-y-6 font-mono text-sm text-zinc-300">
                            <div className="flex gap-3 items-start">
                                <Cpu className="w-5 h-5 text-teal-400 shrink-0 mt-1" />
                                <div>
                                    <h4 className="text-white font-semibold">Systems Mentality</h4>
                                    <p className="text-xs text-zinc-400 mt-1">Deep familiarity with C/C++, concurrency models (pthreads), shared memory IPC, and OS signals.</p>
                                </div>
                            </div>
                            <div className="flex gap-3 items-start">
                                <Server className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                                <div>
                                    <h4 className="text-white font-semibold">Production Execution</h4>
                                    <p className="text-xs text-zinc-400 mt-1">Capable of scaling Express/Next.js routes, managing Docker layers, and automating AWS infrastructure.</p>
                                </div>
                            </div>
                            <div className="flex gap-3 items-start">
                                <Database className="w-5 h-5 text-indigo-400 shrink-0 mt-1" />
                                <div>
                                    <h4 className="text-white font-semibold">Architecture First</h4>
                                    <p className="text-xs text-zinc-400 mt-1">Focusing on normalization, database triggers, index optimizations, and API security (JWT/RBAC).</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Detailed Bio Paragraphs */}
                    <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-zinc-300 text-base sm:text-lg leading-relaxed">
                        <p>
                            I am a software engineer specializing in scalable, cloud-ready systems with a strong focus on backend architecture and performance. Currently pursuing an advanced IT degree, my background bridges <span className="text-white font-semibold">low-level systems systems programming</span> (C/C++, threads, processes) and <span className="text-white font-semibold">production-grade full-stack web development</span>.
                        </p>
                        <p>
                            My core expertise lies in designing clean, reliable API contracts and optimizing complex business workflows into maintainable microservices using <span className="text-blue-400">Node.js/TypeScript</span> and <span className="text-blue-400">Python</span>. I've engineered real-world platforms across wholesale commerce, rental management, and AI-driven Q&A systems.
                        </p>
                        <p>
                            From containers (<span className="text-white font-medium">Docker</span>) and memory layers (<span className="text-white font-medium">Redis</span>) to scalable infrastructure (<span className="text-white font-medium">AWS</span>), my focus remains on long-term system stability—building resilient software engineered to sustain real-world load.
                        </p>
                    </div>
                </div>

                {/* Beyond the Code Reveal Box */}
                <div className="flex justify-center mb-16">
                    <div className="w-full max-w-2xl bg-zinc-950/40 rounded-3xl border border-zinc-900 p-1 flex justify-center">
                        <TextRevealCard
                            text="You know the problem"
                            revealText="I implement the solution"
                            className="bg-black border-transparent text-center"
                        >
                            <TextRevealCardTitle className="text-white font-bold tracking-tight">
                                Beyond the Code
                            </TextRevealCardTitle>
                            <TextRevealCardDescription className="text-zinc-500">
                                Hover to reveal the hidden truth about my approach to engineering.
                            </TextRevealCardDescription>
                        </TextRevealCard>
                    </div>
                </div>

                {/* CV Button */}
                <div className="flex justify-center">
                    <Button
                        onClick={handleDownloadResume}
                        className="rounded-full px-8 py-6 text-base font-semibold bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 hover:border-zinc-700 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                    >
                        <FileDown className="w-5 h-5 text-blue-400" />
                        <span>Download Full CV / Resume (PDF)</span>
                    </Button>
                </div>
            </div>
        </section>
    );
}
