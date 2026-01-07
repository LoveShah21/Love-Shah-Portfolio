'use client'

import { motion } from 'framer-motion'
import { PROFILE } from '@/lib/data'
import {
    TextRevealCard,
    TextRevealCardDescription,
    TextRevealCardTitle,
} from "@/components/ui/text-reveal-card";

export default function About() {
    const words = PROFILE.bio.split(/(\n)/);

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: 0.04 * i },
        }),
    }

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    } as any

    return (
        <section className="min-h-[50vh] flex items-center justify-center bg-white text-black py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-12 tracking-tight">About Me</h2>
                <motion.div
                    className="overflow-hidden flex flex-wrap justify-center text-lg md:text-xl font-medium leading-relaxed max-w-5xl mx-auto"
                    variants={container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {words.map((segment, index) => {
                        if (segment === "\n") {
                            return <div key={index} className="w-full h-6" />;
                        }
                        return segment.split(" ").map((word, wordIndex) => (
                            <motion.span variants={child} key={`${index}-${wordIndex}`} className="mr-1.5 mb-1 inline-block">
                                {word}
                            </motion.span>
                        ));
                    })}
                </motion.div>

                <div className="mt-20 flex justify-center w-full">
                    <TextRevealCard
                        text="You know the problem"
                        revealText="I know the solution"
                        className="bg-black border-white/10"
                    >
                        <TextRevealCardTitle className="text-white">
                            Beyond the Code
                        </TextRevealCardTitle>
                        <TextRevealCardDescription className="text-gray-400">
                            Hover to reveal the hidden truth about my approach to engineering.
                        </TextRevealCardDescription>
                    </TextRevealCard>
                </div>

                <div className="mt-12 flex justify-center">
                    <button
                        onClick={async () => {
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
                        }}
                        className="inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-white bg-gray-600 rounded-full hover:bg-gray-800 transition-colors shadow-lg hover:shadow-gray-500/30 cursor-pointer"
                    >
                        Download Resume
                    </button>
                </div>
            </div>
        </section>
    )
}
