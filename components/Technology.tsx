"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
    Cpu,
    Gauge,
    Crosshair,
    Thermometer,
    Camera,
    Wifi,
    type LucideIcon,
} from "lucide-react";

/**
 * Technology visual.
 * No suitable local PRINTX hardware image exists in the project yet,
 * so a relevant Pexels image is used as a placeholder — kept in a single
 * constant so it can be swapped for your real product photography later.
 */
const technologyImage =
    "https://images.pexels.com/photos/31137459/pexels-photo-31137459.jpeg";

/* ------------------------------------------------------------------ */
/* Scroll-reveal hook (IntersectionObserver, fires once)               */
/* ------------------------------------------------------------------ */
function useReveal<T extends HTMLElement>(threshold = 0.15) {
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
            { threshold }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    return { ref, visible };
}

/* ------------------------------------------------------------------ */
/* Subtle scroll parallax (desktop only, very small offset)            */
/* ------------------------------------------------------------------ */
function useParallax<T extends HTMLElement>(maxOffset = 18) {
    const ref = useRef<T | null>(null);
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.innerWidth < 1024) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let ticking = false;

        const update = () => {
            const rect = el.getBoundingClientRect();
            const viewportCenter = window.innerHeight / 2;
            const elementCenter = rect.top + rect.height / 2;
            const distance = (elementCenter - viewportCenter) / viewportCenter;
            const clamped = Math.max(-1, Math.min(1, distance));
            setOffset(clamped * maxOffset);
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(update);
                ticking = true;
            }
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [maxOffset]);

    return { ref, offset };
}

/* ------------------------------------------------------------------ */
/* Data                                                                 */
/* ------------------------------------------------------------------ */
interface Technology {
    number: string;
    icon: LucideIcon;
    title: string;
    description: string;
    highlight?: string;
}

const TECHNOLOGIES: Technology[] = [
    {
        number: "01",
        icon: Cpu,
        title: "AI Auto Calibration",
        description:
            "Automatically analyzes and adjusts critical print parameters to help maintain consistent results with less manual setup.",
    },
    {
        number: "02",
        icon: Gauge,
        title: "High-Speed CoreXY Motion",
        description:
            "A rigid motion system engineered for fast movement while maintaining precise positioning during demanding prints.",
        highlight: "500 mm/s",
    },
    {
        number: "03",
        icon: Crosshair,
        title: "Precision Extrusion",
        description:
            "Controlled material flow helps produce clean layers, sharp details, and consistent surfaces.",
        highlight: "0.1 mm",
    },
    {
        number: "04",
        icon: Thermometer,
        title: "Smart Temperature Control",
        description:
            "Intelligent thermal management helps maintain stable printing conditions across different materials.",
        highlight: "300°C",
    },
    {
        number: "05",
        icon: Camera,
        title: "Real-Time Monitoring",
        description:
            "Monitor your print progress and keep track of your machine while it works.",
    },
    {
        number: "06",
        icon: Wifi,
        title: "Smart Filament Detection",
        description:
            "Automatically detects filament status to help reduce interruptions and improve printing reliability.",
    },
];

const SPEC_OVERLAY = [
    { label: "Print Speed", value: "500 mm/s" },
    { label: "Layer Precision", value: "0.1 mm" },
    { label: "Nozzle Temp", value: "300°C" },
];

/* ------------------------------------------------------------------ */
/* Technology list item                                                */
/* ------------------------------------------------------------------ */
function TechnologyItem({
    tech,
    index,
    visible,
    isActive,
    onActivate,
    onDeactivate,
    itemRef,
}: {
    tech: Technology;
    index: number;
    visible: boolean;
    isActive: boolean;
    onActivate: () => void;
    onDeactivate: () => void;
    itemRef: (el: HTMLLIElement | null) => void;
}) {
    const Icon = tech.icon;

    return (
        <li
            ref={itemRef}
            style={{ transitionDelay: visible ? `${index * 100}ms` : "0ms" }}
            className={`border-b border-white/8 transition-all duration-700 ease-out last:border-none ${visible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
                }`}
        >
            <button
                type="button"
                onMouseEnter={onActivate}
                onMouseLeave={onDeactivate}
                onFocus={onActivate}
                onBlur={onDeactivate}
                className={`group flex w-full items-start gap-5 py-6 text-left transition-transform duration-300 ease-out ${isActive ? "translate-x-1.5" : "translate-x-0"
                    }`}
            >
                <span
                    className={`text-sm font-semibold transition-colors duration-300 ${isActive ? "text-accent" : "text-white/40"
                        }`}
                >
                    {tech.number}
                </span>

                <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${isActive
                        ? "bg-accent/10 text-accent shadow-[0_0_0_1px_rgba(40,169,255,0.3),0_0_18px_rgba(40,169,255,0.25)]"
                        : "bg-white/5 text-white/70"
                        }`}
                >
                    <Icon size={17} strokeWidth={1.75} />
                </span>

                <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span
                            className={`text-base font-semibold transition-colors duration-300 sm:text-lg ${isActive ? "text-white" : "text-white/80"
                                }`}
                        >
                            {tech.title}
                        </span>
                        {tech.highlight && (
                            <span className="text-sm font-bold text-accent">
                                {tech.highlight}
                            </span>
                        )}
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-white/50">
                        {tech.description}
                    </span>
                    <span
                        className={`mt-3 block h-px bg-accent transition-all duration-500 ease-out ${isActive ? "w-12" : "w-0"
                            }`}
                    />
                </span>
            </button>
        </li>
    );
}

/* ------------------------------------------------------------------ */
/* Main section                                                        */
/* ------------------------------------------------------------------ */
export default function Technology() {
    const header = useReveal<HTMLDivElement>();
    const visual = useReveal<HTMLDivElement>();
    const list = useReveal<HTMLUListElement>(0.1);
    const parallax = useParallax<HTMLDivElement>(16);

    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [indicator, setIndicator] = useState({ top: 0, height: 0 });
    const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
    const listContainerRef = useRef<HTMLUListElement | null>(null);

    const updateIndicator = useCallback((index: number) => {
        const el = itemRefs.current[index];
        const container = listContainerRef.current;
        if (!el || !container) return;
        const elRect = el.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        setIndicator({
            top: elRect.top - containerRect.top,
            height: elRect.height,
        });
    }, []);

    const handleActivate = (index: number) => {
        setActiveIndex(index);
        updateIndicator(index);
    };

    const handleDeactivate = () => setActiveIndex(null);

    return (
        <section id="technology"
            aria-labelledby="technology-heading"
            className="relative overflow-hidden bg-primary py-20 lg:py-28"
        >
            {/* Top transition — soft light-to-dark cue from the Services section */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-black/10 to-transparent"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]"
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div
                    ref={header.ref}
                    className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-out ${header.visible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                        }`}
                >
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <span
                            className={`h-px bg-accent transition-all duration-700 ease-out ${header.visible ? "w-8" : "w-0"
                                }`}
                        />
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                            Engineered for Precision
                        </span>
                        <span
                            className={`h-px bg-accent transition-all duration-700 ease-out ${header.visible ? "w-8" : "w-0"
                                }`}
                        />
                    </div>
                    <h2
                        id="technology-heading"
                        className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
                    >
                        The <span className="text-accent">Technology</span> Behind Every
                        Layer.
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
                        PRINTX combines intelligent automation, high-speed motion, and
                        precision hardware to deliver a smarter, more reliable printing
                        experience.
                    </p>
                </div>

                {/* Two-column layout */}
                <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-10">
                    {/* Visual */}
                    <div
                        ref={visual.ref}
                        className={`relative lg:col-span-7 transition-all duration-700 ease-out ${visual.visible
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-10 opacity-0"
                            }`}
                    >
                        <div
                            ref={parallax.ref}
                            style={{ transform: `translateY(${parallax.offset}px)` }}
                            className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-white/10 bg-secondary sm:aspect-5/4"
                        >
                            <Image
                                src={technologyImage}
                                alt="PRINTX advanced 3D printer technology"
                                fill
                                sizes="(min-width: 1024px) 55vw, 90vw"
                                className="object-cover"
                                priority={false}
                            />

                            {/* Navy wash so overlays stay legible */}
                            <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-primary/10 to-primary/30" />

                            {/* Blueprint grid overlay */}
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-size-[44px_44px] opacity-40"
                            />

                            {/* Scanning ring */}
                            <div
                                aria-hidden="true"
                                className="absolute right-8 top-8 h-24 w-24 rounded-full border border-accent/30 animate-spin-slow sm:h-28 sm:w-28"
                            >
                                <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent" />
                            </div>
                            <div
                                aria-hidden="true"
                                className="absolute right-12 top-12 h-16 w-16 rounded-full border border-dashed border-accent/25 animate-spin-slow-reverse sm:h-20 sm:w-20"
                            />

                            {/* Small technical marker */}
                            <div
                                aria-hidden="true"
                                className="absolute left-8 top-8 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-white/50"
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                Unit&nbsp;X1-PRO
                            </div>

                            {/* Technical spec overlay panel */}
                            <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-3 rounded-xl border border-white/10 bg-primary/70 p-4 backdrop-blur-sm sm:inset-x-6 sm:bottom-6 sm:gap-6 sm:p-5">
                                {SPEC_OVERLAY.map((spec) => (
                                    <div key={spec.label} className="min-w-22.5 flex-1">
                                        <div className="text-[10px] font-medium uppercase tracking-wider text-white/50">
                                            {spec.label}
                                        </div>
                                        <div className="mt-1 text-sm font-bold text-white sm:text-base">
                                            {spec.value}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Technology list */}
                    <div className="relative lg:col-span-5">
                        {/* Active indicator line */}
                        <span
                            aria-hidden="true"
                            className="absolute -left-4 top-0 hidden h-full w-px bg-white/10 lg:block"
                        >
                            <span
                                className="absolute left-0 w-px bg-accent transition-all duration-300 ease-out"
                                style={{
                                    top: indicator.top,
                                    height: activeIndex !== null ? indicator.height : 0,
                                    opacity: activeIndex !== null ? 1 : 0,
                                }}
                            />
                        </span>

                        <ul
                            ref={(node) => {
                                list.ref.current = node;
                                listContainerRef.current = node;
                            }}
                            className="relative"
                        >
                            {TECHNOLOGIES.map((tech, index) => (
                                <TechnologyItem
                                    key={tech.title}
                                    tech={tech}
                                    index={index}
                                    visible={list.visible}
                                    isActive={activeIndex === index}
                                    onActivate={() => handleActivate(index)}
                                    onDeactivate={handleDeactivate}
                                    itemRef={(el) => (itemRefs.current[index] = el)}
                                />
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}