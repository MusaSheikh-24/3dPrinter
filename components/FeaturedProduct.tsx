"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Gauge,
    Ruler,
    Box,
    Thermometer,
    ArrowUpRight,
    Sparkles,
    Zap,
    Shield,
    Cpu,
    Star,
    Truck,
    RotateCcw,
    ChevronLeft,
    ChevronRight,
    Check,
} from "lucide-react";

const SPECS = [
    { icon: Gauge, value: "500 mm/s", label: "Max Speed" },
    { icon: Ruler, value: "0.1 mm", label: "Precision" },
    { icon: Box, value: "320×320×350", label: "Build (mm)" },
    { icon: Thermometer, value: "300°C", label: "Nozzle Temp" },
];

const FEATURES = [
    { icon: Cpu, text: "AI Auto Calibration", desc: "Self-tunes every print" },
    { icon: Zap, text: "Automatic Bed Leveling", desc: "Zero manual setup" },
    { icon: Shield, text: "Multi-Material Support", desc: "PLA, ABS, PETG & more" },
    { icon: Sparkles, text: "Real-Time Monitoring", desc: "Track from anywhere" },
];

const MORE_PRODUCTS = [
    {
        slug: "x1-mini",
        name: "PRINTX X1 Mini",
        tag: "Compact",
        price: "$449",
        spec: "180 × 180 × 200 mm",
        rating: 4.6,
        reviews: "820",
        image:
            "https://images.pexels.com/photos/33977799/pexels-photo-33977799.jpeg",
    },
    {
        slug: "x1-studio",
        name: "PRINTX X1 Studio",
        tag: "Enclosed",
        price: "$999",
        spec: "300 × 300 × 320 mm",
        rating: 4.9,
        reviews: "1.4k",
        image:
            "https://images.pexels.com/photos/31137459/pexels-photo-31137459.jpeg",
        popular: true,
    },
    {
        slug: "x1-ultra",
        name: "PRINTX X1 Ultra",
        tag: "Industrial",
        price: "$1,499",
        spec: "400 × 400 × 450 mm",
        rating: 4.8,
        reviews: "615",
        image:
            "https://images.pexels.com/photos/12656436/pexels-photo-12656436.jpeg",
    },
];

export default function FeaturedProduct() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const updateScrollState = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };

    useEffect(() => {
        updateScrollState();
    }, []);

    const scrollByAmount = (dir: "left" | "right") => {
        const el = scrollRef.current;
        if (!el) return;
        const amount = el.clientWidth * 0.8;
        el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
    };

    return (
        <section
            id="products"
            aria-labelledby="featured-product-heading"
            className="relative w-full overflow-hidden bg-surface py-16 lg:py-24"
        >
            <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Intro */}
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div className="max-w-xl">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            The PRINTX X1 Series
                        </span>
                        <h2
                            id="featured-product-heading"
                            className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl"
                        >
                            Meet the PRINTX <span className="text-accent">X1 Pro</span>
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                            Precision engineering meets intelligent automation—built to
                            turn ambitious ideas into physical products.
                        </p>

                        <div className="mt-4 flex items-center gap-2">
                            <div className="flex items-center gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                                ))}
                            </div>
                            <span className="text-sm font-semibold text-primary">4.9</span>
                            <span className="text-sm text-muted">
                                · Trusted by 10,000+ makers worldwide
                            </span>
                        </div>
                    </div>

                    <a
                        href="#buy"
                        className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-primary/15 bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-md sm:inline-flex"
                    >
                        Buy Now
                        <ArrowUpRight size={15} />
                    </a>
                </div>

                {/* Bento showcase */}
                <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-2 lg:items-stretch">
                    {/* Image tile — now links to detail page */}
                    <Link
                        href="/product/x1-pro"
                        className="group relative min-h-[360px] overflow-hidden rounded-3xl border border-border bg-white shadow-[0_20px_50px_-24px_rgba(7,26,47,0.2)] transition-shadow duration-500 hover:shadow-[0_28px_60px_-24px_rgba(7,26,47,0.3)] lg:min-h-[560px]"
                    >
                        <Image
                            src="https://images.pexels.com/photos/17716910/pexels-photo-17716910.jpeg"
                            alt="PRINTX X1 Pro 3D printer"
                            fill
                            sizes="(min-width: 1024px) 45vw, 90vw"
                            priority
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-primary/60 via-transparent to-transparent" />

                        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/40 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold text-primary shadow-sm backdrop-blur-sm">
                            <Sparkles size={12} className="text-accent" />
                            AI-Calibrated
                        </div>

                        <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-primary shadow-sm backdrop-blur-sm">
                            <Star size={12} className="fill-amber-400 text-amber-400" />
                            4.9
                        </div>

                        <span className="absolute inset-0 flex items-center justify-center bg-primary/0 opacity-0 transition-all duration-300 group-hover:bg-primary/20 group-hover:opacity-100">
                            <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-primary opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                View Full Details
                                <ArrowUpRight size={15} />
                            </span>
                        </span>

                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/15 bg-primary/70 px-4 py-3 backdrop-blur-md">
                            <span className="text-xs font-semibold uppercase tracking-wide text-white/70">
                                Unit X1-PRO
                            </span>
                            <span className="text-sm font-bold text-white">$799</span>
                        </div>
                    </Link>

                    {/* Right stack */}
                    <div className="flex flex-col gap-5">
                        <div className="rounded-3xl border border-border bg-white p-6 transition-colors duration-300 hover:border-accent/30 sm:p-7">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
                                Professional 3D Printer
                            </span>
                            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                                PRINTX X1 Pro
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted">
                                Built for creators, engineers, and businesses who demand
                                speed, precision, and reliability.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-primary p-6 text-white sm:p-7">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <div className="text-[11px] font-medium uppercase tracking-wide text-white/50">
                                        Starting at
                                    </div>
                                    <div className="mt-1 flex items-baseline gap-1.5">
                                        <span className="text-3xl font-extrabold sm:text-4xl">$799</span>
                                        <span className="text-sm font-medium text-white/40 line-through">
                                            $949
                                        </span>
                                    </div>
                                </div>
                                <Link
                                    href="/product/x1-pro"
                                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-6px_rgba(40,169,255,0.5)]"
                                >
                                    Explore
                                    <ArrowUpRight size={15} />
                                </Link>
                            </div>

                            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs font-medium text-white/60">
                                <span className="inline-flex items-center gap-1.5">
                                    <Truck size={14} className="text-accent" />
                                    Free Shipping
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <Shield size={14} className="text-accent" />
                                    2-Year Warranty
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <RotateCcw size={14} className="text-accent" />
                                    30-Day Returns
                                </span>
                            </div>
                        </div>

                        <div className="grid flex-1 grid-cols-2 gap-3 rounded-3xl border border-border bg-white p-4 sm:p-5">
                            {SPECS.map((spec) => (
                                <div
                                    key={spec.label}
                                    className="group flex flex-col justify-center gap-2 rounded-xl p-3 transition-colors duration-200 hover:bg-surface"
                                >
                                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent transition-transform duration-200 group-hover:scale-110">
                                        <spec.icon size={16} />
                                    </span>
                                    <div className="text-sm font-bold leading-tight text-primary sm:text-base">
                                        {spec.value}
                                    </div>
                                    <div className="text-[10px] uppercase tracking-wide text-muted">
                                        {spec.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Feature grid */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {FEATURES.map((feature) => (
                        <div
                            key={feature.text}
                            className="group flex items-start gap-3 rounded-2xl border border-border bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_12px_28px_-16px_rgba(7,26,47,0.25)]"
                        >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110">
                                <feature.icon size={17} />
                            </span>
                            <div>
                                <div className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                                    {feature.text}
                                    <Check size={13} className="text-accent" />
                                </div>
                                <p className="mt-0.5 text-xs text-muted">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile CTAs */}
                <div className="mt-8 flex flex-col gap-3 sm:hidden">
                    <Link
                        href="/product/x1-pro"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                    >
                        Explore X1 Pro
                        <ArrowUpRight size={15} />
                    </Link>
                    <a
                        href="#buy"
                        className="inline-flex items-center justify-center rounded-lg border border-primary/20 bg-white px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5"
                    >
                        Buy Now
                    </a>
                </div>

                {/* More products */}
                <div className="mt-16 border-t border-border pt-10 lg:mt-20">
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                                The Lineup
                            </span>
                            <h4 className="mt-1 text-lg font-bold text-primary sm:text-xl">
                                Explore More PRINTX Printers
                            </h4>
                        </div>

                        <div className="flex items-center gap-3">
                            <a
                                href="#products"
                                className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-primary transition-colors duration-200 hover:text-accent sm:inline-flex"
                            >
                                View all
                                <ArrowUpRight size={14} />
                            </a>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => scrollByAmount("left")}
                                    disabled={!canScrollLeft}
                                    aria-label="Scroll to previous products"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-primary transition-all duration-200 hover:border-accent/40 hover:text-accent disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => scrollByAmount("right")}
                                    disabled={!canScrollRight}
                                    aria-label="Scroll to next products"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-primary transition-all duration-200 hover:border-accent/40 hover:text-accent disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="relative mt-6">
                        <div
                            ref={scrollRef}
                            onScroll={updateScrollState}
                            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                        >
                            {MORE_PRODUCTS.map((product) => (
                                <Link
                                    key={product.slug}
                                    href={`/product/${product.slug}`}
                                    className="group relative flex w-64 shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_16px_36px_-16px_rgba(7,26,47,0.22)] sm:w-72"
                                >
                                    {product.popular && (
                                        <span className="absolute right-3 top-3 z-10 rounded-full bg-accent px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-white shadow-sm">
                                            Popular
                                        </span>
                                    )}

                                    <div className="relative h-36 w-full overflow-hidden bg-surface sm:h-40">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            sizes="288px"
                                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-primary/70 via-transparent to-transparent" />
                                        <span className="absolute bottom-3 left-3 rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                                            {product.tag}
                                        </span>

                                        <span className="absolute inset-0 flex items-center justify-center bg-primary/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-primary">
                                                View Details
                                                <ArrowUpRight size={13} />
                                            </span>
                                        </span>
                                    </div>

                                    <div className="flex flex-1 flex-col p-4">
                                        <div className="flex items-center justify-between">
                                            <h5 className="text-sm font-semibold text-primary">
                                                {product.name}
                                            </h5>
                                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted">
                                                <Star size={11} className="fill-amber-400 text-amber-400" />
                                                {product.rating}
                                                <span className="text-muted/70">({product.reviews})</span>
                                            </span>
                                        </div>
                                        <p className="mt-0.5 text-xs text-muted">{product.spec}</p>
                                        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                                            <span className="text-sm font-bold text-primary">
                                                {product.price}
                                            </span>
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                                                <ArrowUpRight size={13} />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-surface to-transparent" />
                    </div>
                </div>
            </div>
        </section>
    );
}