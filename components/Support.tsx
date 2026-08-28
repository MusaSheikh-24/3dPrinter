"use client";

import { useEffect, useRef, useState } from "react";
import {
    Settings,
    Wrench,
    BookOpen,
    Headphones,
    Plus,
    ArrowRight,
    ShieldCheck,
    type LucideIcon,
} from "lucide-react";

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
interface SupportOption {
    number: string;
    icon: LucideIcon;
    title: string;
    description: string;
}

const SUPPORT_OPTIONS: SupportOption[] = [
    {
        number: "01",
        icon: Settings,
        title: "Setup & Installation",
        description:
            "Get your PRINTX printer configured and ready to start printing.",
    },
    {
        number: "02",
        icon: Wrench,
        title: "Troubleshooting",
        description:
            "Find practical solutions for common printing and hardware issues.",
    },
    {
        number: "03",
        icon: BookOpen,
        title: "Printing Guides",
        description:
            "Learn how to optimize settings, materials, and print quality.",
    },
    {
        number: "04",
        icon: Headphones,
        title: "Technical Support",
        description:
            "Connect with the PRINTX support team for technical assistance.",
    },
];

interface FAQ {
    question: string;
    answer: string;
}

const FAQS: FAQ[] = [
    {
        question: "How do I set up my PRINTX X1 Pro?",
        answer:
            "Follow the guided setup process to connect your printer, level the build surface, load filament, and complete the initial calibration.",
    },
    {
        question: "Which materials can I use?",
        answer:
            "PRINTX is designed to support a range of common 3D printing materials. Always check the recommended temperature and material requirements for your specific printer configuration.",
    },
    {
        question: "What should I do if my print fails?",
        answer:
            "Start with the basic troubleshooting checks for bed adhesion, filament flow, temperature, and calibration. If the issue continues, contact PRINTX Support for assistance.",
    },
];

/* ------------------------------------------------------------------ */
/* Support option row                                                   */
/* ------------------------------------------------------------------ */
function SupportOptionItem({
    option,
    index,
    visible,
}: {
    option: SupportOption;
    index: number;
    visible: boolean;
}) {
    const Icon = option.icon;

    return (
        <a
            href="#support"
            style={{ transitionDelay: visible ? `${index * 100}ms` : "0ms" }}
            className={`group flex items-start gap-4 rounded-xl border border-border bg-white p-5 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_14px_32px_-18px_rgba(40,169,255,0.3)] ${visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
                }`}
        >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface text-primary transition-all duration-300 group-hover:bg-accent/10 group-hover:text-accent group-hover:shadow-[0_0_16px_rgba(40,169,255,0.25)]">
                <Icon size={18} strokeWidth={1.75} />
            </span>

            <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-primary sm:text-base">
                        {option.title}
                    </span>
                    <span className="text-xs font-semibold text-muted/50">
                        {option.number}
                    </span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted">
                    {option.description}
                </span>
            </span>

            <ArrowRight
                size={16}
                className="mt-1 shrink-0 text-muted/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
            />
        </a>
    );
}

/* ------------------------------------------------------------------ */
/* FAQ item                                                             */
/* ------------------------------------------------------------------ */
function FAQItem({
    faq,
    index,
    isOpen,
    onToggle,
    visible,
}: {
    faq: FAQ;
    index: number;
    isOpen: boolean;
    onToggle: () => void;
    visible: boolean;
}) {
    return (
        <div
            style={{ transitionDelay: visible ? `${index * 100}ms` : "0ms" }}
            className={`overflow-hidden rounded-xl border bg-white transition-all duration-500 ease-out ${isOpen ? "border-accent/40" : "border-border"
                } ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
        >
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
                <span className="text-sm font-semibold text-primary sm:text-base">
                    {faq.question}
                </span>
                <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-accent text-white" : "bg-surface text-primary"
                        }`}
                >
                    <Plus size={14} />
                </span>
            </button>

            <div
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                className="grid transition-all duration-300 ease-in-out"
                style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                }}
            >
                <div className="overflow-hidden">
                    <p
                        className={`px-5 pb-4 text-sm leading-relaxed text-muted transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"
                            }`}
                    >
                        {faq.answer}
                    </p>
                </div>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Main section                                                        */
/* ------------------------------------------------------------------ */
export default function Support() {
    const header = useReveal<HTMLDivElement>();
    const panel = useReveal<HTMLDivElement>();
    const options = useReveal<HTMLDivElement>(0.1);
    const faqReveal = useReveal<HTMLDivElement>(0.1);

    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenFaq((prev) => (prev === index ? null : index));
    };

    return (
        <section
            id="support"
            aria-labelledby="support-heading"
            className="relative overflow-hidden bg-surface py-20 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                            PRINTX Support
                        </span>
                        <span
                            className={`h-px bg-accent transition-all duration-700 ease-out ${header.visible ? "w-8" : "w-0"
                                }`}
                        />
                    </div>
                    <h2
                        id="support-heading"
                        className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl"
                    >
                        Help When You Need It.
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                        From setup to your most demanding prints, our{" "}
                        <span className="text-accent">support</span> resources are here
                        to help you get the most from your PRINTX experience.
                    </p>
                </div>

                {/* Main support panel */}
                <div
                    ref={panel.ref}
                    className={`relative mt-14 overflow-hidden rounded-2xl bg-primary p-8 transition-all duration-700 ease-out sm:p-10 lg:mt-16 lg:p-14 ${panel.visible
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-8 opacity-0"
                        }`}
                >
                    {/* Technical visual — subtle blueprint / radar */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-size-[48px_48px]"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-accent/10 blur-[110px]"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-8 top-8 hidden h-40 w-40 items-center justify-center sm:flex lg:right-14 lg:top-1/2 lg:-translate-y-1/2"
                    >
                        <span className="absolute h-full w-full rounded-full border border-accent/20 animate-spin-slow" />
                        <span className="absolute h-[70%] w-[70%] rounded-full border border-dashed border-accent/25 animate-spin-slow-reverse" />
                        <span className="absolute h-[35%] w-[35%] rounded-full bg-accent/10 blur-md animate-pulse-glow" />
                        <ShieldCheck size={28} className="relative z-10 text-accent" />
                    </div>

                    <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-5 lg:items-center lg:gap-10">
                        <div className="lg:col-span-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                Need a Hand?
                            </span>

                            <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                                Let&apos;s Get Your Printer Running Perfectly.
                            </h3>
                            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
                                Find answers, setup guidance, troubleshooting help, and
                                technical resources designed specifically for PRINTX.
                            </p>

                            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                                <a
                                    href="#support"
                                    className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-6px_rgba(40,169,255,0.5)]"
                                >
                                    Visit Support Center
                                </a>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-transparent px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-white/50 hover:bg-white/5"
                                >
                                    Contact Support
                                </a>
                            </div>

                            {/* Response time + PRINTX Care badge */}
                            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">
                                <div>
                                    <div className="text-[11px] uppercase tracking-wide text-white/40">
                                        Typical response
                                    </div>
                                    <div className="mt-0.5 text-sm font-semibold text-white">
                                        Within 24 hours
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[11px] font-semibold uppercase tracking-wide text-accent">
                                        PRINTX Care
                                    </div>
                                    <div className="mt-0.5 text-sm font-semibold text-white">
                                        Support that stays with you.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Spacer column to balance the visual on large screens */}
                        <div className="hidden lg:col-span-2 lg:block" />
                    </div>
                </div>

                {/* Support options */}
                <div
                    ref={options.ref}
                    className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4"
                >
                    {SUPPORT_OPTIONS.map((option, index) => (
                        <SupportOptionItem
                            key={option.title}
                            option={option}
                            index={index}
                            visible={options.visible}
                        />
                    ))}
                </div>

                {/* FAQ preview */}
                <div className="mt-16 lg:mt-20">
                    <div className="mx-auto max-w-2xl text-center">
                        <h3 className="text-xl font-bold text-primary sm:text-2xl">
                            Common Questions
                        </h3>
                        <p className="mt-2 text-sm text-muted sm:text-base">
                            Quick answers to a few things new PRINTX owners often ask.
                        </p>
                    </div>

                    <div
                        ref={faqReveal.ref}
                        className="mx-auto mt-8 flex max-w-2xl flex-col gap-3"
                    >
                        {FAQS.map((faq, index) => (
                            <FAQItem
                                key={faq.question}
                                faq={faq}
                                index={index}
                                isOpen={openFaq === index}
                                onToggle={() => toggleFaq(index)}
                                visible={faqReveal.visible}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}