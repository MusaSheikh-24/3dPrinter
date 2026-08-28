"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Target, Eye, Sparkles } from "lucide-react";

/**
 * About visual.
 * No suitable local PRINTX manufacturing image exists in the project yet,
 * so a relevant Pexels image is used as a placeholder — kept in a single
 * constant so it can be swapped for your real photography later.
 */
const aboutImage =
    "https://images.pexels.com/photos/19124400/pexels-photo-19124400.jpeg";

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
/* Data                                                                 */
/* ------------------------------------------------------------------ */
interface Value {
    number: string;
    title: string;
    description: string;
}

const VALUES: Value[] = [
    {
        number: "01",
        title: "Precision",
        description: "We obsess over the details that make every layer count.",
    },
    {
        number: "02",
        title: "Innovation",
        description:
            "We continuously explore better ways to design, print, and create.",
    },
    {
        number: "03",
        title: "Simplicity",
        description:
            "Powerful technology should be easy to understand and use.",
    },
];

interface Statistic {
    value: string;
    label: string;
}

const STATISTICS: Statistic[] = [
    { value: "10K+", label: "Printers" },
    { value: "50+", label: "Countries" },
    { value: "99%", label: "Customer Satisfaction" },
    { value: "24/7", label: "Support" },
];

export default function About() {
    const header = useReveal<HTMLDivElement>();
    const imageReveal = useReveal<HTMLDivElement>();
    const content = useReveal<HTMLDivElement>();
    const missionVision = useReveal<HTMLDivElement>();
    const values = useReveal<HTMLDivElement>(0.1);
    const stats = useReveal<HTMLDivElement>();

    return (
        <section id="about"
            aria-labelledby="about-heading"
            className="relative overflow-hidden bg-surface py-20 lg:py-28"
        >
            {/* Subtle top transition cue from the dark Technology section */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/40 to-transparent"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-40 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/5 blur-[120px]"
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
                            About PRINTX
                        </span>
                        <span
                            className={`h-px bg-accent transition-all duration-700 ease-out ${header.visible ? "w-8" : "w-0"
                                }`}
                        />
                    </div>
                    <h2
                        id="about-heading"
                        className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl"
                    >
                        We&apos;re Building the{" "}
                        <span className="text-accent">Future of Making.</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                        PRINTX was created with a simple belief: advanced manufacturing
                        shouldn&apos;t be limited to large factories and complex
                        workflows. Everyone with a great idea should have the tools to
                        bring it to life.
                    </p>
                </div>

                {/* Two-column editorial layout */}
                <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-2 lg:items-center lg:gap-16">
                    {/* Image */}
                    <div
                        ref={imageReveal.ref}
                        className={`relative transition-all duration-700 ease-out ${imageReveal.visible
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-10 opacity-0"
                            }`}
                    >
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-4 rounded-3xl bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                        />
                        <div className="group relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-border shadow-[0_20px_50px_-20px_rgba(7,26,47,0.2)] sm:aspect-5/4">
                            <Image
                                src={aboutImage}
                                alt="PRINTX 3D printing and manufacturing technology"
                                fill
                                sizes="(min-width: 1024px) 45vw, 90vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-primary/50 via-transparent to-transparent" />

                            {/* Floating technical badge */}
                            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-lg border border-white/15 bg-primary/70 px-3.5 py-2.5 backdrop-blur-sm sm:right-auto">
                                <Sparkles size={13} className="shrink-0 text-accent" />
                                <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/90 sm:text-[11px]">
                                    Precision &bull; Innovation &bull; Creation
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Story content */}
                    <div
                        ref={content.ref}
                        className={`transition-all duration-700 ease-out ${content.visible
                            ? "translate-x-0 opacity-100"
                            : "translate-x-10 opacity-0"
                            }`}
                    >
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                            Our Story
                        </span>
                        <h3 className="mt-3 text-2xl font-bold text-primary sm:text-3xl">
                            From Ideas to Physical Reality.
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                            PRINTX brings together precision hardware, intelligent
                            software, and modern manufacturing techniques to create 3D
                            printing systems designed around the people who use them.
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                            We believe the best technology should feel powerful without
                            feeling complicated. That&apos;s why every part of the PRINTX
                            experience is designed to help creators move from an idea to a
                            finished object with confidence.
                        </p>

                        {/* Mission & Vision */}
                        <div
                            ref={missionVision.ref}
                            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2"
                        >
                            <div
                                className={`border-l-2 border-accent pl-4 transition-all duration-700 ease-out ${missionVision.visible
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-6 opacity-0"
                                    }`}
                            >
                                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                                    <Target size={14} className="text-accent" />
                                    Our Mission
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-muted">
                                    Make professional 3D printing simpler, faster, and more
                                    accessible.
                                </p>
                            </div>

                            <div
                                style={{
                                    transitionDelay: missionVision.visible ? "120ms" : "0ms",
                                }}
                                className={`border-l-2 border-accent pl-4 transition-all duration-700 ease-out ${missionVision.visible
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-6 opacity-0"
                                    }`}
                            >
                                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                                    <Eye size={14} className="text-accent" />
                                    Our Vision
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-muted">
                                    A world where anyone can turn a digital idea into something
                                    real.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Company values */}
                <div
                    ref={values.ref}
                    className="mt-16 grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-20"
                >
                    {VALUES.map((value, index) => (
                        <div
                            key={value.title}
                            style={{
                                transitionDelay: values.visible ? `${index * 120}ms` : "0ms",
                            }}
                            className={`px-1 py-6 transition-all duration-700 ease-out first:pl-0 last:pr-0 sm:px-6 ${values.visible
                                ? "translate-y-0 opacity-100"
                                : "translate-y-8 opacity-0"
                                }`}
                        >
                            <span className="text-xs font-semibold text-accent">
                                {value.number}
                            </span>
                            <h4 className="mt-2 text-base font-bold uppercase tracking-wide text-primary">
                                {value.title}
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-muted">
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Statistics */}
                <div
                    ref={stats.ref}
                    className="mt-16 grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-0 lg:mt-20"
                >
                    {STATISTICS.map((stat, index) => (
                        <div
                            key={stat.label}
                            style={{
                                transitionDelay: stats.visible ? `${index * 100}ms` : "0ms",
                            }}
                            className={`text-center transition-all duration-700 ease-out sm:px-4 ${index !== 0 ? "sm:border-l sm:border-border" : ""
                                } ${stats.visible
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-6 opacity-0"
                                }`}
                        >
                            <div className="text-2xl font-extrabold text-accent sm:text-3xl">
                                {stat.value}
                            </div>
                            <div className="mt-1 text-xs font-medium uppercase tracking-wide text-primary sm:text-sm">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}