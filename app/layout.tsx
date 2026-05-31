import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import { AnalyticsProvider } from "@/components/ui/analytics";
import { Suspense } from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Love Shah | SDE Full-Stack Developer (Backend-Leaning)",
    description: "Systems-driven Portfolio of Love Shah. Focuses on backend microservices, performance benchmarks, and multi-threaded systems engineering.",
    openGraph: {
        title: "Love Shah | SDE Full-Stack Developer (Backend-Leaning)",
        description: "Systems-focused Portfolio showing detailed architectural case studies, concurrency lock visualizers, and secure validated contact pipelines.",
        type: "website",
        locale: "en_US",
        siteName: "Love Shah Portfolio"
    }
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.className} overflow-x-hidden antialiased bg-black text-white`}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Person",
                            "name": "Love Shah",
                            "jobTitle": "Software Engineer",
                            "url": "https://loveshah.vercel.app",
                            "sameAs": [
                                "https://github.com/LoveShah21",
                                "https://www.linkedin.com/in/love-shah-142398289/"
                            ],
                            "knowsAbout": [
                                "Software Engineering",
                                "Full-Stack Development",
                                "Systems Programming",
                                "Node.js",
                                "TypeScript",
                                "Docker",
                                "AWS",
                                "C++"
                            ]
                        })
                    }}
                />
                <Suspense fallback={null}>
                    <AnalyticsProvider>
                        <SmoothScroll>
                            <Navbar />
                            {children}
                        </SmoothScroll>
                    </AnalyticsProvider>
                </Suspense>
            </body>
        </html>
    );
}
