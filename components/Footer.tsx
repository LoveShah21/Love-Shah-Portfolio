"use client";

import React, { useState } from "react";
import { PROFILE } from "@/lib/data";
import { Send, Loader2, CheckCircle2, AlertTriangle, MessageSquare, Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [feedback, setFeedback] = useState("");

    const validateForm = () => {
        if (!name || name.trim().length < 2) {
            setFeedback("Name must be at least 2 characters.");
            setStatus("error");
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            setFeedback("Please enter a valid email address.");
            setStatus("error");
            return false;
        }
        if (!message || message.trim().length < 10) {
            setFeedback("Message must be at least 10 characters.");
            setStatus("error");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("idle");
        setFeedback("");

        if (!validateForm()) return;

        setStatus("submitting");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, message }),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus("success");
                setFeedback(data.message || "Message sent successfully!");
                setName("");
                setEmail("");
                setMessage("");
            } else {
                setStatus("error");
                setFeedback(data.error || "Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Form submit error:", error);
            setStatus("error");
            setFeedback("Failed to connect to server. Please try again later.");
        }
    };

    return (
        <section className="bg-black text-white pt-24 pb-12 px-4 border-t border-zinc-900 relative">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.02),transparent_70%)] pointer-events-none" />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
                    {/* Left: Contact Info & Message (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                <span className="text-xs font-bold font-mono tracking-widest text-blue-400 uppercase">
                                    Get In Touch
                                </span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-4">
                                Let&apos;s Build Something
                            </h2>
                            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-sm">
                                Have an SDE role, backend system needs, or a complex software feature you&apos;d like to collaborate on? Drop a message!
                            </p>
                        </div>

                        {/* Channels Grid */}
                        <div className="space-y-4">
                            <a
                                href={`mailto:${PROFILE.contact.email}`}
                                className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group font-mono text-sm"
                            >
                                <div className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-zinc-700 transition-colors">
                                    <Mail className="w-4 h-4 text-blue-400" />
                                </div>
                                <span>{PROFILE.contact.email}</span>
                            </a>
                            <a
                                href={PROFILE.contact.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group font-mono text-sm"
                            >
                                <div className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-zinc-700 transition-colors">
                                    <Linkedin className="w-4 h-4 text-blue-400" />
                                </div>
                                <span>LinkedIn Connection</span>
                            </a>
                            <a
                                href={PROFILE.contact.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group font-mono text-sm"
                            >
                                <div className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-zinc-700 transition-colors">
                                    <Github className="w-4 h-4 text-blue-400" />
                                </div>
                                <span>GitHub Repositories</span>
                            </a>
                        </div>
                    </div>

                    {/* Right: Contact Form (7 cols) */}
                    <div className="lg:col-span-7 bg-zinc-950/40 border border-zinc-900 rounded-3xl p-6 sm:p-8 backdrop-blur-md relative overflow-hidden group">
                        {/* Glowing top line */}
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-blue-500/20 to-indigo-500/20 group-hover:from-blue-500/40 group-hover:to-indigo-500/40 transition-colors" />

                        <h3 className="text-lg font-bold font-mono text-white mb-6 flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-blue-400" />
                            <span>send_message.ts</span>
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Status Notifications */}
                            {status === "success" && (
                                <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-emerald-400 text-xs sm:text-sm font-mono flex gap-2.5 items-start">
                                    <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
                                    <span>{feedback}</span>
                                </div>
                            )}

                            {status === "error" && (
                                <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl text-red-400 text-xs sm:text-sm font-mono flex gap-2.5 items-start">
                                    <AlertTriangle className="w-4.5 h-4.5 shrink-0 animate-pulse" />
                                    <span>{feedback}</span>
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5 font-mono">
                                    <label className="text-[10px] tracking-widest text-zinc-500 uppercase">Name</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="e.g., Jane Doe"
                                        disabled={status === "submitting"}
                                        className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                                    />
                                </div>
                                <div className="space-y-1.5 font-mono">
                                    <label className="text-[10px] tracking-widest text-zinc-500 uppercase">Email</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="e.g., jane@example.com"
                                        disabled={status === "submitting"}
                                        className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5 font-mono">
                                <label className="text-[10px] tracking-widest text-zinc-500 uppercase">Message</label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Write your project details or role description..."
                                    disabled={status === "submitting"}
                                    rows={5}
                                    className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-colors resize-none"
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={status === "submitting"}
                                className="w-full sm:w-auto rounded-xl px-6 py-5 text-sm font-semibold font-mono bg-white hover:bg-zinc-200 text-black border border-white cursor-pointer transition-colors flex items-center justify-center gap-2 group disabled:opacity-50"
                            >
                                {status === "submitting" ? (
                                    <>
                                        <Loader2 className="w-4.5 h-4.5 animate-spin" />
                                        <span>Submitting Pipeline...</span>
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" />
                                        <span>Submit Message</span>
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Footer copyright */}
                <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-zinc-500 font-mono gap-4">
                    <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
                    <p className="text-[10px]">Contact form rate-limited & DB Mapped.</p>
                </div>
            </div>
        </section>
    );
}
