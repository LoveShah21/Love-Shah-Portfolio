'use client'

import { motion } from 'framer-motion'
import { EXPERIENCE } from '@/lib/data'

export default function Experience() {
    return (
        <section className="bg-zinc-900 text-white py-24 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold mb-16 text-center">Experience</h2>

                <div className="relative">
                    {EXPERIENCE.map((exp, index) => (
                        <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 last:mb-0">
                            {/* Sticky Date Side */}
                            <div className="md:sticky md:top-32 h-fit text-right pr-8 border-r border-zinc-700 hidden md:block">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="text-2xl font-bold text-blue-400"
                                >
                                    {exp.period}
                                </motion.div>
                                <div className="text-xl font-semibold mt-2">{exp.company}</div>
                            </div>

                            {/* Mobile Date (visible only on small screens) */}
                            <div className="md:hidden mb-2">
                                <span className="text-blue-400 font-bold block">{exp.period}</span>
                                <span className="text-xl font-semibold">{exp.company}</span>
                            </div>

                            {/* Content Side */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5 }}
                                className="bg-zinc-800 p-8 rounded-2xl shadow-xl hover:bg-zinc-700 transition-colors"
                            >
                                <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                                <p className="text-zinc-300 text-lg leading-relaxed">
                                    {exp.description}
                                </p>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
