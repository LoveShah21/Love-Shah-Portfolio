"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { LimelightNav, NavItem } from "@/components/ui/limelight-nav";
import { Home, User, Code2, Briefcase, FolderGit2, Mail, Terminal } from "lucide-react";

export default function Navbar() {
    const [activeIndex, setActiveIndex] = useState(0);

    const scrollToSection = useCallback((id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    }, []);

    const navItems: NavItem[] = useMemo(() => [
        {
            id: 'home',
            icon: <Home />,
            label: 'Home',
            onClick: () => scrollToSection('home')
        },
        {
            id: 'about',
            icon: <User />,
            label: 'About',
            onClick: () => scrollToSection('about')
        },
        {
            id: 'skills',
            icon: <Code2 />,
            label: 'Skills',
            onClick: () => scrollToSection('skills')
        },
        {
            id: 'experience',
            icon: <Briefcase />,
            label: 'Experience',
            onClick: () => scrollToSection('experience')
        },
        {
            id: 'projects',
            icon: <FolderGit2 />,
            label: 'Projects',
            onClick: () => scrollToSection('projects')
        },
        {
            id: 'playground',
            icon: <Terminal />,
            label: 'Playground',
            onClick: () => scrollToSection('playground')
        },
        {
            id: 'contact',
            icon: <Mail />,
            label: 'Contact',
            onClick: () => scrollToSection('contact')
        },
    ], [scrollToSection]);

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: "-20% 0px -20% 0px", // Trigger when section is near center
            threshold: 0.2,
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = navItems.findIndex((item) => item.id === entry.target.id);
                    if (index !== -1) {
                        setActiveIndex(index);
                    }
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        navItems.forEach((item) => {
            const element = document.getElementById(String(item.id));
            if (element) {
                observer.observe(element);
            }
        });

        return () => observer.disconnect();
    }, [navItems]);

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
            <div className="pointer-events-auto shadow-2xl rounded-xl">
                <LimelightNav
                    items={navItems}
                    activeIndex={activeIndex}
                    onTabChange={setActiveIndex}
                    className="bg-black/80 backdrop-blur-md border border-white/10 text-white rounded-xl"
                    limelightClassName="bg-zinc-500 shadow-[0_50px_25px_rgba(59,130,246,0.5)]"
                />
            </div>
        </div>
    );
}
