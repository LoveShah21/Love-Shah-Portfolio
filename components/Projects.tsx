'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PROJECTS } from '@/lib/data'

export default function Projects() {
    const targetRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: targetRef,
    })

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"])

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-neutral-900">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-4">
                    <div className="w-[30vw] shrink-0 flex items-center justify-center">
                        <h2 className="text-6xl font-bold text-white writing-vertical-rl rotate-180">
                            Selected Works
                        </h2>
                    </div>
                    {PROJECTS.map((project, index) => (
                        <div
                            key={index}
                            className="group relative h-[70vh] w-[80vw] md:w-[60vw] overflow-hidden rounded-3xl bg-neutral-800 border border-neutral-700"
                        >
                            <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-4xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-xl text-neutral-300 mb-4">{project.description}</p>
                                <div className="flex gap-2">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-sm text-white backdrop-blur-sm">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
