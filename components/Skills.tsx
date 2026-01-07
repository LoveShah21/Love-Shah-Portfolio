'use client'

import SkillsArchitecture from "@/components/ui/skills-architecture"

export default function Skills() {
    return (
        <section className="min-h-[80vh] flex items-center justify-center bg-black text-white py-20 px-4">
            <div className="max-w-6xl mx-auto flex flex-col items-center w-full">
                <h2 className="text-4xl font-bold mb-16 tracking-tight text-center">Technical Expertise</h2>
                <div className="w-full flex justify-center">
                    <SkillsArchitecture />
                </div>
            </div>
        </section>
    )
}
