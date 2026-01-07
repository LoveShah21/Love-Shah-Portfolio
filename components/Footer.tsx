'use client'

import { PROFILE } from '@/lib/data'

export default function Footer() {
    return (
        <div
            className="relative h-[500px]"
            style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
        >
            <div className="fixed bottom-0 h-[500px] w-full bg-black text-white flex flex-col justify-center items-center">
                <div className="text-center">
                    <h2 className="text-6xl md:text-9xl font-bold mb-8 tracking-tighter">
                        Let's Talk
                    </h2>
                    <div className="flex gap-8 justify-center text-xl">
                        <a href={PROFILE.contact.whatsapp} target='_blank' rel='noopener noreferrer' className="hover:text-green-400 transition-colors">
                            WhatsApp
                        </a>
                        <a href={`mailto:${PROFILE.contact.email}`} className="hover:text-red-400 transition-colors">
                            Email
                        </a>
                        <a href={PROFILE.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                            LinkedIn
                        </a>
                        <a href={PROFILE.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                            GitHub
                        </a>
                    </div>
                    <p className="mt-12 text-zinc-500">
                        © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    )
}
