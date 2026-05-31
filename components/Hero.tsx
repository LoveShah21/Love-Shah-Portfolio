"use client";

import { motion } from "framer-motion";
import { FloatingPaths } from "@/components/ui/background-paths";
import { PROFILE } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, FileDown, Mail } from "lucide-react";

export default function Hero() {
    const handleScroll = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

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
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white px-4">
            {/* Background Animation Layer */}
            <div className="absolute inset-0 z-0">
                <FloatingPaths position={1} />
                <FloatingPaths position={-1} />
            </div>

            {/* Content Card Layer */}
            <div className="relative z-10 container mx-auto text-center max-w-4xl">
                {/* Tech Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                    className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-blue-400 backdrop-blur-md mb-8"
                >
                    <Terminal className="w-4 h-4" />
                    <span>SDE</span>
                </motion.div>

                {/* Animated Name */}
                <h1 className="text-5xl sm:text-7xl md:text-8xl font-black mb-6 tracking-tighter">
                    <motion.span
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.8 }}
                        className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70"
                    >
                        {PROFILE.name}
                    </motion.span>
                </h1>

                {/* Tagline / Subheading */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-lg sm:text-xl md:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-teal-400 to-indigo-400 mb-8 max-w-2xl mx-auto"
                >
                    {PROFILE.tagline}
                </motion.p>

                {/* High-Signal Bio */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-10"
                >
                    I build and deploy production-ready full-stack applications (e-commerce, rental, Q&A, ML pipelines) and optimize low-level systems. Specializing in <span className="text-white font-medium">Node.js/TypeScript</span>, <span className="text-white font-medium">backend architecture</span>, <span className="text-white font-medium">Docker</span>, and <span className="text-white font-medium">performance tuning</span>.
                </motion.p>

                {/* Interactive CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <Button
                        onClick={() => handleScroll("projects")}
                        className="w-full sm:w-auto rounded-full px-8 py-6 text-base font-semibold bg-white hover:bg-zinc-200 text-black border border-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] cursor-pointer flex items-center justify-center gap-2 group"
                    >
                        <span>View Projects</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>

                    <Button
                        onClick={() => handleScroll("contact")}
                        variant="outline"
                        className="w-full sm:w-auto rounded-full px-8 py-6 text-base font-semibold border-zinc-700 hover:border-white bg-transparent hover:bg-zinc-900 text-white transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                    >
                        <Mail className="w-5 h-5" />
                        <span>Get in Touch</span>
                    </Button>

                    <Button
                        onClick={handleDownloadResume}
                        variant="ghost"
                        className="w-full sm:w-auto rounded-full px-8 py-6 text-base font-semibold text-zinc-400 hover:text-white transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                        <FileDown className="w-5 h-5" />
                        <span>Resume PDF</span>
                    </Button>
                </motion.div>
            </div>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent pointer-events-none z-10" />
        </div>
    );
}
