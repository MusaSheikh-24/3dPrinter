"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // <-- Added for path checking
import { ArrowUp, Printer } from "lucide-react";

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
        title: "Product",
        links: [
            { label: "X1 Pro", href: "/product/x1-pro" },
            { label: "3D Printers", href: "/product/x1-mini" },
            { label: "Accessories", href: "/product/x1-studio" },
            { label: "Filaments", href: "/product/x1-ultra" },
        ],
    },
    {
        title: "Services",
        links: [
            { label: "3D Printing", href: "/#services" },
            { label: "Rapid Prototyping", href: "/#services" },
            { label: "Custom Design", href: "/#services" },
            { label: "Small-Batch Manufacturing", href: "/#services" },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About", href: "/#about" },
            { label: "Contact", href: "/contact" },
        ],
    },
    {
        title: "Support",
        links: [
            { label: "Help Center", href: "/#support" },
            { label: "FAQ", href: "/#support" },
        ],
    },
];

const SOCIAL_LINKS = [
    { label: "Instagram", short: "IG", href: "#" },
    { label: "YouTube", short: "YT", href: "#" },
    { label: "LinkedIn", short: "in", href: "#" },
    { label: "X", short: "X", href: "#" },
];

const LEGAL_LINKS = [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
];

/* ------------------------------------------------------------------ /
/ Main component                                                       /
/ ------------------------------------------------------------------ */
export default function Footer() {
    const pathname = usePathname(); // <-- Get current path
    const brand = useReveal<HTMLDivElement>();
    const nav = useReveal<HTMLDivElement>(0.05);
    const bottom = useReveal<HTMLDivElement>();

    const scrollToTop = () => {
        if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <footer className="relative overflow-hidden bg-primary">
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* ------------------------------------------------------ */}
                {/* BRAND + NAVIGATION                                     */}
                {/* ------------------------------------------------------ */}
                <div className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:gap-6 lg:py-12">

                    {/* Brand */}
                    <div
                        ref={brand.ref}
                        className={`lg:col-span-3 transition-all duration-700 ease-out ${brand.visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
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
                            Precision 3D printing technology for creators, engineers, and businesses.
                        </p>

                        {/* Social links */}
                        <div className="mt-4 flex items-center gap-2">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[11px] font-semibold text-white/60 transition-all duration-300 hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                                >
                                    {social.short}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation columns */}
                    <div
                        ref={nav.ref}
                        className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-9"
                    >
                        {FOOTER_COLUMNS.map((column, index) => (
                            <div
                                key={column.title}
                                style={{
                                    transitionDelay: nav.visible ? `${index * 90}ms` : "0ms",
                                }}
                                className={`transition-all duration-700 ease-out ${nav.visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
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
                                                onClick={(e) => {
                                                    // Agar link mein hash (#) hai
                                                    if (link.href.includes("#")) {
                                                        const [path, hash] = link.href.split("#");
                                                        const targetPath = path === "" ? "/" : path;

                                                        // Agar user already usi page par hai, to manual scroll karo
                                                        if (pathname === targetPath) {
                                                            e.preventDefault(); // Default next.js navigation roko
                                                            const element = document.getElementById(hash);
                                                            if (element) {
                                                                element.scrollIntoView({ behavior: "smooth" });
                                                                // URL update karo bina page reload kiye
                                                                window.history.replaceState(null, "", link.href);
                                                            }
                                                        }
                                                    }
                                                }}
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
                {/* BOTTOM BAR                                               */}
                {/* ------------------------------------------------------ */}
                <div
                    ref={bottom.ref}
                    className={`flex flex-col items-center justify-between gap-3 border-t border-white/10 py-4 transition-all duration-700 ease-out sm:flex-row ${bottom.visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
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
                className="group fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-primary text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_10px_24px_-8px_rgba(40,169,255,0.45)]"
            >
                <ArrowUp
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                />
            </button>
        </footer>
    );
}