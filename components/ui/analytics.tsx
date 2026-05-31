"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

// Type definition for telemetry event parameters
export interface TelemetryEvent {
    name: string;
    properties?: Record<string, unknown>;
}

interface CustomWindow extends Window {
    posthog?: {
        capture: (event: string, properties?: Record<string, unknown>) => void;
    };
}

// Track a custom telemetry event
export function trackEvent(name: string, properties?: Record<string, unknown>) {
    // Respect user privacy settings via standard navigator.doNotTrack check
    if (typeof navigator !== "undefined" && navigator.doNotTrack === "1") {
        return;
    }

    // Console logging in dev mode for easy testing and debugging
    if (process.env.NODE_ENV === "development") {
        console.log(`[Telemetry Event] Name: "${name}"`, properties ? properties : "");
    }

    // Production PostHog or Plausible integration hooks
    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const posthog = typeof window !== "undefined" ? (window as CustomWindow).posthog : undefined;
    if (posthogKey && posthog) {
        try {
            posthog.capture(name, properties);
        } catch (e) {
            console.error("Telemetry error capturing event:", e);
        }
    }
}

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (!pathname) return;

        // Construct complete URL string
        const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
        
        // Track page view event
        trackEvent("Page View", { url });

        // Production PostHog pageview capture hook
        const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
        const posthog = typeof window !== "undefined" ? (window as CustomWindow).posthog : undefined;
        if (posthogKey && posthog) {
            try {
                posthog.capture("$pageview", { $current_url: url });
            } catch (e) {
                console.error("Telemetry error capturing page view:", e);
            }
        }
    }, [pathname, searchParams]);

    return <>{children}</>;
}
