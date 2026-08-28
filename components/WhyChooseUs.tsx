"use client";
import { useEffect, useRef, useState } from "react";
import {
    BrainCircuit,
    Gauge,
    Crosshair,
    Camera,
    Layers,
    ScanLine,
    VolumeX,
    type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Lightweight scroll-reveal hook (no external animation library)     */
/* ------------------------------------------------------------------ */
function useReveal<T extends HTMLElement>() {
    const ref = useRef<T | null>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return { ref, visible };
}

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */
interface Feature {
    icon: LucideIcon;
    title: string;
    description: string;
    highlight?: string;
    tags?: string[];
}

const SUPPORTING_FEATURES: Feature[] = [
    {
        icon: Gauge,
        title: "High-Speed Printing",
        description:
            "Move from concept to finished part faster with a high-speed motion system engineered for reliable performance.",
        highlight: "500 mm/s",
    },
    {
        icon: Crosshair,
        title: "Precision Extrusion",
        description:
            "Controlled extrusion delivers consistent layers and detailed results across demanding prints.",
        highlight: "0.1 mm",
    },
    {
        icon: Camera,
        title: "Smart Monitoring",
        description:
            "Keep an eye on your print with intelligent monitoring designed to help detect problems before they become expensive failures.",
    },
    {
        icon: Layers,
        title: "Multi-Material Support",
        description:
            "Print with a wide range of materials for prototypes, functional components, creative projects, and everyday parts.",
        tags: ["PLA", "PETG", "ABS", "TPU"],
    },
];

const SECONDARY_FEATURES: Feature[] = [
    {
        icon: ScanLine,
        title: "Automatic Bed Leveling",
        description:
            "Automatic leveling helps create a reliable first layer without complicated manual adjustments.",
    },
    {
        icon: VolumeX,
        title: "Quiet Performance",
        description:
            "Engineered motion and intelligent control help keep the printing experience quieter in home, studio, and professional environments.",
    },
];

const STATS = [
    { value: "500 mm/s", label: "Maximum Speed" },
    { value: "0.1 mm", label: "Layer Precision" },
    { value: "300°C", label: "Max Nozzle" },
    { value: "24/7", label: "Smart Monitoring" },
];

/* ------------------------------------------------------------------ */
/* Feature card                                                       */
/* ------------------------------------------------------------------ */
function FeatureCard({
    feature,
    index,
    visible,
}: {
    feature: Feature;
    index: number;
    visible: boolean;
}) {
    const Icon = feature.icon;
    return (
        <div
            style={{ transitionDelay: visible ? `${index * 100}ms` : "0ms" }}
            className={`group relative rounded-xl border border-white/8 bg-secondary p-5 transition-all duration-700 ease-out hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_12px_30px_-10px_rgba(40,169,255,0.25)] sm:p-6 ${visible
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-8 scale-[0.97] opacity-0"
                }`}
        >
            <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-accent transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:bg-accent/10">
                    <Icon size={18} strokeWidth={1.75} />
                </span>
                {feature.highlight && (
                    <span className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-accent">
                        {feature.highlight}
                    </span>
                )}
            </div>
            <h4 className="mt-4 text-base font-semibold text-white">
                {feature.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
                {feature.description}
            </p>
            {feature.tags && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {feature.tags.map((tag, i) => (
                        <span
                            key={tag}
                            style={{ transitionDelay: visible ? `${300 + i * 60}ms` : "0ms" }}
                            className={`rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium uppercase tracking-wide text-white/70 transition-all duration-500 ${visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                                }`}
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Main section                                                       */
/* ------------------------------------------------------------------ */
export default function WhyChooseUs() {
    const header = useReveal<HTMLDivElement>();
    const mainFeature = useReveal<HTMLDivElement>();
    const grid = useReveal<HTMLDivElement>();
    const secondaryRow = useReveal<HTMLDivElement>();
    const statRow = useReveal<HTMLDivElement>();

    return (
        <section
            aria-labelledby="why-printx-heading"
            className="relative overflow-hidden bg-primary py-20 lg:py-28"
        >
            {/* Background decorations removed for a cleaner look */}

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div
                    ref={header.ref}
                    className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-out ${header.visible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-6 opacity-0"
                        }`}
                >
                    <div
                        className={`mb-4 flex items-center justify-center gap-3 transition-all duration-700 ease-out ${header.visible ? "opacity-100" : "opacity-0"
                            }`}
                    >
                        <span
                            className={`h-px bg-accent transition-all duration-700 ease-out ${header.visible ? "w-8" : "w-0"
                                }`}
                        />
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                            Engineered Different
                        </span>
                        <span
                            className={`h-px bg-accent transition-all duration-700 ease-out ${header.visible ? "w-8" : "w-0"
                                }`}
                        />
                    </div>
                    <h2
                        id="why-printx-heading"
                        className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
                    >
                        <span className="text-accent">Precision</span> Built Into Every
                        Layer.
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
                        From intelligent calibration to high-speed motion control, PRINTX
                        combines advanced engineering with a simple printing experience.
                    </p>
                </div>

                {/* Main feature + supporting grid */}
                <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-20 lg:grid-cols-5">
                    {/* Large AI Calibration panel */}
                    <div
                        ref={mainFeature.ref}
                        className={`relative overflow-hidden rounded-2xl border border-white/8 bg-secondary p-8 transition-all duration-700 ease-out hover:border-accent/30 lg:col-span-2 lg:p-10 ${mainFeature.visible
                                ? "translate-y-0 opacity-100"
                                : "translate-y-8 opacity-0"
                            }`}
                    >
                        {/* Technical visual: animated calibration rings */}
                        <div
                            aria-hidden="true"
                            className="relative mx-auto mb-8 flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48"
                        >
                            <div className="absolute h-full w-full rounded-full bg-accent/10 blur-2xl animate-pulse-glow" />
                            {/* Outer solid ring — slow rotation */}
                            <div className="absolute h-full w-full rounded-full border border-accent/20 animate-spin-slow">
                                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent">
                                    <span className="absolute inset-0 rounded-full bg-accent animate-ping-slow" />
                                </span>
                            </div>
                            {/* Middle dashed ring — reverse rotation */}
                            <div className="absolute h-[70%] w-[70%] rounded-full border border-dashed border-accent/30 animate-spin-slow-reverse">
                                <span className="absolute top-1/2 -right-1 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent/70" />
                            </div>
                            {/* Inner ring — static */}
                            <div className="absolute h-[40%] w-[40%] rounded-full border border-white/15" />
                            <BrainCircuit
                                size={34}
                                strokeWidth={1.5}
                                className="relative z-10 text-accent transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                            Core Technology
                        </span>
                        <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                            AI-Powered Calibration
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
                            PRINTX automatically analyzes and adjusts key print parameters
                            to help deliver consistent results with less manual setup.
                        </p>
                    </div>

                    {/* Supporting features */}
                    <div
                        ref={grid.ref}
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-3"
                    >
                        {SUPPORTING_FEATURES.map((feature, index) => (
                            <FeatureCard
                                key={feature.title}
                                feature={feature}
                                index={index}
                                visible={grid.visible}
                            />
                        ))}
                    </div>
                </div>

                {/* Secondary feature row */}
                <div
                    ref={secondaryRow.ref}
                    className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2"
                >
                    {SECONDARY_FEATURES.map((feature, index) => (
                        <FeatureCard
                            key={feature.title}
                            feature={feature}
                            index={index}
                            visible={secondaryRow.visible}
                        />
                    ))}
                </div>

                {/* Technical stat strip */}
                <div
                    ref={statRow.ref}
                    className={`mt-16 grid grid-cols-2 gap-y-8 rounded-2xl border border-white/8 bg-secondary/60 px-6 py-8 transition-all duration-700 ease-out sm:grid-cols-4 sm:gap-0 sm:px-10 ${statRow.visible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-8 opacity-0"
                        }`}
                >
                    {STATS.map((stat, index) => (
                        <div
                            key={stat.label}
                            style={{ transitionDelay: statRow.visible ? `${index * 100}ms` : "0ms" }}
                            className={`text-center transition-all duration-700 ease-out sm:px-6 ${index !== 0 ? "sm:border-l sm:border-white/10" : ""
                                } ${statRow.visible
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-4 opacity-0"
                                }`}
                        >
                            <div className="text-xl font-bold text-white sm:text-2xl">
                                {stat.value}
                            </div>
                            <div className="mt-1 text-[11px] uppercase tracking-wider text-white/50 sm:text-xs">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}