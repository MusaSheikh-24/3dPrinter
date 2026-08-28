"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUp, Printer, ArrowRight } from "lucide-react";

/* ------------------------------------------------------------------ /
/ Scroll-reveal hook (IntersectionObserver, fires once)               /
/ ------------------------------------------------------------------ */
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

/* ------------------------------------------------------------------ /
/ Data                                                                 /
/ ------------------------------------------------------------------ */
interface FooterColumn {
    title: string;
    links: { label: string; href: string }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
    {
        title: "Products",
        links: [
            { label: "X1 Pro", href: "/products/x1-pro" },
            { label: "3D Printers", href: "/products" },
            { label: "Accessories", href: "/products/accessories" },
            { label: "Filaments", href: "/products/filaments" },
        ],
    },
    {
        title: "Services",
        links: [
            { label: "3D Printing", href: "/services" },
            { label: "Rapid Prototyping", href: "/services#prototyping" },
            { label: "Custom Design", href: "/services#design" },
            { label: "Small-Batch Manufacturing", href: "/services#manufacturing" },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About PRINTX", href: "/about" },
            { label: "Technology", href: "/technology" },
            { label: "Why PRINTX", href: "/#why-printx" },
            { label: "Careers", href: "/careers" },
        ],
    },
    {
        title: "Support",
        links: [
            { label: "Support Center", href: "/support" },
            { label: "Setup Guides", href: "/support/setup" },
            { label: "Troubleshooting", href: "/support/troubleshooting" },
            { label: "Contact Support", href: "/contact" },
            { label: "FAQ", href: "/support#faq" },
        ],
    },
];

const SOCIAL_LINKS = [
    { label: "Instagram", short: "IG", href: "#" },
    { label: "YouTube", short: "YT", href: "#" },
    { label: "LinkedIn", short: "in", href: "#" },
    { label: "X / Twitter", short: "X", href: "#" },
];

const LEGAL_LINKS = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
];

/* ------------------------------------------------------------------ /
/ Main component                                                       /
/ ------------------------------------------------------------------ */
export default function Footer() {
    const cta = useReveal<HTMLDivElement>();
    const brand = useReveal<HTMLDivElement>();
    const nav = useReveal<HTMLDivElement>(0.05);
    const bottom = useReveal<HTMLDivElement>();
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail("");
    };

    const scrollToTop = () => {
        if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <footer className="relative overflow-hidden bg-primary">
            {/* Background boxes removed */}

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* ------------------------------------------------------ */}
                {/* TOP CTA                                                  */}
                {/* ------------------------------------------------------ */}
                <div
                    ref={cta.ref}
                    className={`border-b border-white/10 py-8 text-center transition-all duration-700 ease-out sm:py-10 ${cta.visible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-5 opacity-0"
                        }`}
                >
                    <h2 className="mx-auto max-w-2xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                        Ready to Build{" "}
                        <span className="text-accent">What&apos;s Next?</span>
                    </h2>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-white/60 sm:text-base">
                        Bring your ideas to life with PRINTX precision 3D printing.
                    </p>
                    <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Link
                            href="/products/x1-pro"
                            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-6px_rgba(40,169,255,0.5)]"
                        >
                            Explore X1 Pro
                            <ArrowRight size={15} />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/5"
                        >
                            Contact Support
                        </Link>
                    </div>
                </div>

                {/* ------------------------------------------------------ */}
                {/* BRAND + NAVIGATION + NEWSLETTER                          */}
                {/* ------------------------------------------------------ */}
                <div className="grid grid-cols-1 gap-8 py-8 lg:grid-cols-12 lg:gap-6 lg:py-10">
                    {/* Brand */}
                    <div
                        ref={brand.ref}
                        className={`lg:col-span-4 transition-all duration-700 ease-out ${brand.visible
                                ? "translate-y-0 opacity-100"
                                : "translate-y-5 opacity-0"
                            }`}
                    >
                        <Link href="/" className="group inline-flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-primary transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                                <Printer size={18} strokeWidth={2} />
                            </span>
                            <span className="text-lg font-extrabold tracking-tight text-white">
                                PRINT<span className="text-accent">X</span>
                            </span>
                        </Link>
                        <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/50">
                            Precision 3D printing technology for creators, engineers,
                            designers, and businesses.
                        </p>
                        <p className="mt-2 text-sm font-semibold text-white">
                            Make it <span className="text-accent">real.</span>
                        </p>
                        {/* Social links */}
                        <div className="mt-4 flex items-center gap-2">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[11px] font-semibold text-white/60 transition-all duration-300 hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                                >
                                    {social.short}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation columns */}
                    <div
                        ref={nav.ref}
                        className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-8"
                    >
                        {FOOTER_COLUMNS.map((column, index) => (
                            <div
                                key={column.title}
                                style={{
                                    transitionDelay: nav.visible ? `${index * 90}ms` : "0ms",
                                }}
                                className={`transition-all duration-700 ease-out ${nav.visible
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-5 opacity-0"
                                    }`}
                            >
                                <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/40">
                                    {column.title}
                                </h4>
                                <ul className="mt-3 flex flex-col gap-2">
                                    {column.links.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="group inline-flex items-center gap-1 text-sm text-white/60 transition-colors duration-200 hover:text-accent"
                                            >
                                                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                                                    {link.label}
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ------------------------------------------------------ */}
                {/* NEWSLETTER                                               */}
                {/* ------------------------------------------------------ */}
                <div className="border-t border-white/10 py-6">
                    <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
                        <div>
                            <h4 className="text-base font-bold text-white sm:text-lg">
                                Stay in the loop.
                            </h4>
                            <p className="mt-1 text-sm text-white/50">
                                Get product updates, printing tips, and the latest from PRINTX.
                            </p>
                        </div>
                        <form
                            onSubmit={handleSubscribe}
                            className="w-full max-w-sm shrink-0"
                        >
                            <label htmlFor="footer-newsletter-email" className="sr-only">
                                Email address
                            </label>
                            <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-secondary p-1.5">
                                <input
                                    id="footer-newsletter-email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Your email address"
                                    className="w-full min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    className="shrink-0 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-6px_rgba(40,169,255,0.5)]"
                                >
                                    Subscribe
                                </button>
                            </div>
                            <p
                                className={`mt-2 text-xs text-accent transition-opacity duration-300 ${subscribed ? "opacity-100" : "opacity-0"
                                    }`}
                                role="status"
                            >
                                Thanks for subscribing.
                            </p>
                        </form>
                    </div>
                </div>

                {/* ------------------------------------------------------ */}
                {/* BOTTOM BAR                                               */}
                {/* ------------------------------------------------------ */}
                <div
                    ref={bottom.ref}
                    className={`flex flex-col items-center justify-between gap-3 border-t border-white/10 py-4 transition-all duration-700 ease-out sm:flex-row ${bottom.visible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-4 opacity-0"
                        }`}
                >
                    <p className="text-xs text-white/40">
                        © 2026 PRINTX. All rights reserved.
                    </p>
                    <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                        {LEGAL_LINKS.map((link) => (
                            <li key={link.label}>
                                <Link
                                    href={link.href}
                                    className="text-xs text-white/40 transition-colors duration-200 hover:text-accent"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Back to top */}
            <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="group fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-primary text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_10px_24px_-8px_rgba(40,169,255,0.45)]"
            >
                <ArrowUp
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                />
            </button>
        </footer>
    );
}