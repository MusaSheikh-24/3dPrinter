"use client";

import { useEffect, useRef, useState } from "react";
import {
    Printer,
    Rocket,
    PenTool,
    Factory,
    Layers3,
    Wrench,
    ArrowRight,
    type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Scroll-reveal hook (fires once, IntersectionObserver based)        */
/* ------------------------------------------------------------------ */
function useReveal<T extends HTMLElement>(threshold = 0.1) {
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
/* Data                                                               */
/* ------------------------------------------------------------------ */
interface Service {
    number: string;
    icon: LucideIcon;
    title: string;
    description: string;
}

// Sabhi services ko ek array mein combine kar diya hai uniform grid ke liye
const SERVICES: Service[] = [
    {
        number: "01",
        icon: Printer,
        title: "3D Printing",
        description:
            "Produce high-quality parts, prototypes, models, and functional components with precision-focused PRINTX technology.",
    },
    {
        number: "02",
        icon: Rocket,
        title: "Rapid Prototyping",
        description:
            "Turn concepts into physical prototypes quickly, allowing you to test, improve, and validate ideas faster.",
    },
    {
        number: "03",
        icon: PenTool,
        title: "Custom Design",
        description:
            "Transform your ideas into optimized 3D models ready for printing, testing, and production.",
    },
    {
        number: "04",
        icon: Factory,
        title: "Small-Batch Manufacturing",
        description:
            "Produce low-volume parts without expensive tooling or long production setup times.",
    },
    {
        number: "05",
        icon: Layers3,
        title: "Material Consulting",
        description:
            "Choose the right material for strength, flexibility, temperature resistance, durability, and finish.",
    },
    {
        number: "06",
        icon: Wrench,
        title: "Technical Support",
        description:
            "Get practical guidance for printer setup, calibration, materials, troubleshooting, and print optimization.",
    },
];

/* ------------------------------------------------------------------ */
/* Main Section                                                       */
/* ------------------------------------------------------------------ */
export default function Services() {
    const header = useReveal<HTMLDivElement>();
    const grid = useReveal<HTMLDivElement>(0.05);

    return (
        <section id="services"
            aria-labelledby="services-heading"
            className="relative overflow-hidden bg-surface py-16 lg:py-20"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div
                    ref={header.ref}
                    className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-out ${header.visible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-8 opacity-0"
                        }`}
                >
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <span
                            className={`h-px bg-accent transition-all duration-700 ease-out ${header.visible ? "w-8" : "w-0"
                                }`}
                        />
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                            Our Services
                        </span>
                        <span
                            className={`h-px bg-accent transition-all duration-700 ease-out ${header.visible ? "w-8" : "w-0"
                                }`}
                        />
                    </div>
                    <h2
                        id="services-heading"
                        className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl"
                    >
                        Everything You Need to{" "}
                        <span className="text-accent">Bring Ideas to Life.</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                        From the first digital concept to the final physical product,
                        PRINTX provides the technology and expertise to turn ideas into
                        reality.
                    </p>
                </div>

                {/* Services Grid */}
                <div
                    ref={grid.ref}
                    className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 lg:mt-14"
                >
                    {SERVICES.map((service, index) => {
                        const Icon = service.icon;
                        // Staggered animation delay for each card
                        const delay = index * 100;

                        return (
                            <div
                                key={service.title}
                                className={`group relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-500 hover:shadow-xl hover:border-accent/20 ${grid.visible
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-12 opacity-0"
                                    }`}
                                style={{ transitionDelay: grid.visible ? `${delay}ms` : "0ms" }}
                            >
                                {/* 
                                    BACKGROUND FILL EFFECT 
                                    Bottom se top tak smooth blue fill
                                */}
                                <div className="absolute inset-0 z-0 bg-accent origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />

                                {/* Content */}
                                <div className="relative z-10 flex h-full flex-col">
                                    {/* Icon & Number */}
                                    <div className="flex items-start justify-between mb-5">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-all duration-500 group-hover:bg-white/20 group-hover:text-white group-hover:scale-110">
                                            <Icon size={24} strokeWidth={1.75} />
                                        </div>
                                        <span className="text-sm font-bold text-muted/20 transition-colors duration-500 group-hover:text-white/40">
                                            {service.number}
                                        </span>
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="text-xl font-bold text-primary transition-colors duration-500 group-hover:text-white mb-2">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm text-muted leading-relaxed transition-colors duration-500 group-hover:text-white/85 flex-grow">
                                        {service.description}
                                    </p>

                                    {/* Bottom Link / Arrow */}
                                    <div className="mt-6 pt-4 border-t border-border/50 transition-colors duration-500 group-hover:border-white/20">
                                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 group-hover:text-white">
                                            Explore Service
                                            <ArrowRight
                                                size={16}
                                                className="transition-transform duration-300 group-hover:translate-x-1"
                                            />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}