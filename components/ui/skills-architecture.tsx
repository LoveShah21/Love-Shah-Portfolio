"use client";

import React from "react";
import { motion } from "framer-motion";
import { SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { SKILLS } from "@/lib/data";

interface SkillsArchitectureProps {
    className?: string;
    circleText?: string;
    badgeTexts?: {
        first: string;
        second: string;
        third: string;
        fourth: string;
    };
    title?: string;
    lightColor?: string;
}

const SkillsArchitecture = ({
    className,
    circleText = "Skills",
    badgeTexts = {
        first: "Frontend",
        second: "Backend",
        third: "ML / AI",
        fourth: "Cloud",
    },
    title = "Full Stack Engineering Core",
    lightColor = "#3B82F6",
}: SkillsArchitectureProps) => {
    // Flatten skills for display
    const allSkills = [...SKILLS.languages, ...SKILLS.frontend, ...SKILLS.backend];
    // We'll take a subset or all, depending on space. Let's try to fit them.
    // To make them "float", we can assign random positions or just grid them with floating animation.
    // Given the container size, a cloud layout might be best.

    return (
        <div
            className={cn(
                "relative flex h-[450px] w-full max-w-[600px] flex-col items-center",
                className
            )}
        >
            {/* SVG Paths  */}
            <svg
                className="h-full sm:w-full text-zinc-900"
                width="100%"
                height="100%"
                viewBox="0 0 200 100"
            >
                <g
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="0.4"
                    strokeDasharray="100 100"
                    pathLength="100"
                >
                    <path d="M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 10" />
                    <path d="M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 10" />
                    <path d="M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 10" />
                    <path d="M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 10" />
                    {/* Animation For Path Starting */}
                    <animate
                        attributeName="stroke-dashoffset"
                        from="100"
                        to="0"
                        dur="1s"
                        fill="freeze"
                        calcMode="spline"
                        keySplines="0.25,0.1,0.5,1"
                        keyTimes="0; 1"
                    />
                </g>
                {/* Blue Lights */}
                <g mask="url(#db-mask-1)">
                    <circle
                        className="database db-light-1"
                        cx="0"
                        cy="0"
                        r="12"
                        fill="url(#db-blue-grad)"
                    />
                </g>
                <g mask="url(#db-mask-2)">
                    <circle
                        className="database db-light-2"
                        cx="0"
                        cy="0"
                        r="12"
                        fill="url(#db-blue-grad)"
                    />
                </g>
                <g mask="url(#db-mask-3)">
                    <circle
                        className="database db-light-3"
                        cx="0"
                        cy="0"
                        r="12"
                        fill="url(#db-blue-grad)"
                    />
                </g>
                <g mask="url(#db-mask-4)">
                    <circle
                        className="database db-light-4"
                        cx="0"
                        cy="0"
                        r="12"
                        fill="url(#db-blue-grad)"
                    />
                </g>
                {/* Buttons */}
                <g stroke="currentColor" fill="none" strokeWidth="0.4">
                    {/* First Button - Frontend */}
                    <g>
                        <rect
                            fill="#000000"
                            stroke="#222121ff"
                            x="14"
                            y="5"
                            width="34"
                            height="10"
                            rx="5"
                        ></rect>
                        <text
                            x="31"
                            y="12"
                            fill="white"
                            stroke="none"
                            fontSize="4"
                            fontWeight="600"
                            textAnchor="middle"
                        >
                            {badgeTexts.first}
                        </text>
                    </g>
                    {/* Second Button - Backend */}
                    <g>
                        <rect
                            fill="#000000"
                            stroke="#222121ff"
                            x="60"
                            y="5"
                            width="34"
                            height="10"
                            rx="5"
                        ></rect>
                        <text
                            x="77"
                            y="12"
                            fill="white"
                            stroke="none"
                            fontSize="4"
                            fontWeight="600"
                            textAnchor="middle"
                        >
                            {badgeTexts.second}
                        </text>
                    </g>
                    {/* Third Button - ML */}
                    <g>
                        <rect
                            fill="#000000"
                            stroke="#222121ff"
                            x="108"
                            y="5"
                            width="34"
                            height="10"
                            rx="5"
                        ></rect>
                        <text
                            x="125"
                            y="12"
                            fill="white"
                            stroke="none"
                            fontSize="4"
                            fontWeight="600"
                            textAnchor="middle"
                        >
                            {badgeTexts.third}
                        </text>
                    </g>
                    {/* Fourth Button - Cloud */}
                    <g>
                        <rect
                            fill="#000000"
                            stroke="#222121ff"
                            x="150"
                            y="5"
                            width="40"
                            height="10"
                            rx="5"
                        ></rect>
                        <text
                            x="170"
                            y="12"
                            fill="white"
                            stroke="none"
                            fontSize="4"
                            fontWeight="600"
                            textAnchor="middle"
                        >
                            {badgeTexts.fourth}
                        </text>
                    </g>
                </g>
                <defs>
                    {/* 1 -  user list */}
                    <mask id="db-mask-1">
                        <path
                            d="M 31 10 v 15 q 0 5 5 5 h 59 q 5 0 5 5 v 10"
                            strokeWidth="0.5"
                            stroke="white"
                        />
                    </mask>
                    {/* 2 - task list */}
                    <mask id="db-mask-2">
                        <path
                            d="M 77 10 v 10 q 0 5 5 5 h 13 q 5 0 5 5 v 10"
                            strokeWidth="0.5"
                            stroke="white"
                        />
                    </mask>
                    {/* 3 - backlogs */}
                    <mask id="db-mask-3">
                        <path
                            d="M 124 10 v 10 q 0 5 -5 5 h -14 q -5 0 -5 5 v 10"
                            strokeWidth="0.5"
                            stroke="white"
                        />
                    </mask>
                    {/* 4 - misc */}
                    <mask id="db-mask-4">
                        <path
                            d="M 170 10 v 15 q 0 5 -5 5 h -60 q -5 0 -5 5 v 10"
                            strokeWidth="0.5"
                            stroke="white"
                        />
                    </mask>
                    {/* Blue Grad */}
                    <radialGradient id="db-blue-grad" fx="1">
                        <stop offset="0%" stopColor={lightColor} />
                        <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                </defs>
            </svg>
            {/* Main Box */}
            <div className="absolute bottom-0 flex w-full flex-col items-center">
                {/* bottom shadow */}
                <div className="absolute -bottom-4 h-[100px] w-[62%] rounded-lg bg-blue-500/20 blur-xl" />
                {/* box title */}
                <div className="absolute -top-3 z-20 flex items-center justify-center rounded-lg border border-black bg-[#101112] px-3 py-1">
                    <SparklesIcon className="size-3 text-blue-400" />
                    <span className="ml-2 text-[10px] text-white">
                        {title}
                    </span>
                </div>
                {/* box outter circle */}
                <div className="absolute -bottom-8 z-30 grid h-[60px] w-[60px] place-items-center rounded-full border-t border-black bg-[#141516] font-semibold text-xs text-white">
                    {circleText}
                </div>
                {/* box content */}
                <div className="relative z-10 flex h-[200px] w-full items-center justify-center overflow-hidden rounded-xl border border-black bg-black/80 backdrop-blur-md shadow-2xl">
                    {/* Dynamic Floating Skills */}
                    <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-3 p-6">
                        {allSkills.map((skill) => (
                            <motion.div
                                key={skill}
                                className="rounded-full bg-[#18181B] px-3 py-1 border border-zinc-800 text-[10px] font-medium text-white shadow-sm"
                                animate={{
                                    y: [0, -5, 0],
                                    x: [0, (skill.charCodeAt(0) % 5) - 2, 0]
                                }}
                                transition={{
                                    duration: 3 + (skill.length % 3),
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: (skill.charCodeAt(skill.length - 1) % 4) * 0.5
                                }}
                            >
                                {skill}
                            </motion.div>
                        ))}
                    </div>

                    {/* Circles */}
                    <motion.div
                        className="absolute -bottom-14 h-[100px] w-[100px] rounded-full border-t border-blue-500/30 bg-blue-500/5"
                        animate={{
                            scale: [0.98, 1.02, 0.98, 1, 1, 1, 1, 1, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute -bottom-20 h-[145px] w-[145px] rounded-full border-t border-blue-500/30 bg-blue-500/5"
                        animate={{
                            scale: [1, 1, 1, 0.98, 1.02, 0.98, 1, 1, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute -bottom-[100px] h-[190px] w-[190px] rounded-full border-t border-blue-500/30 bg-blue-500/5"
                        animate={{
                            scale: [1, 1, 1, 1, 1, 0.98, 1.02, 0.98, 1, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute -bottom-[120px] h-[235px] w-[235px] rounded-full border-t border-blue-500/30 bg-blue-500/5"
                        animate={{
                            scale: [1, 1, 1, 1, 1, 1, 0.98, 1.02, 0.98, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
            </div>
        </div>
    );
};

export default SkillsArchitecture;
