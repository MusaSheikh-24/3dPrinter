"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Printer, Search, Menu, X } from "lucide-react";

const NAV_LINKS = [
    { label: "Products", href: "/products" },
    { label: "Technology", href: "/technology" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Support", href: "/support" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    // Track scroll position for sticky navbar styling
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Lock body scroll while mobile menu is open
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    // Handle smooth scrolling to sections
    const handleNavClick = (href: string) => {
        setOpen(false); // Close mobile menu

        // Remove leading slash to get the ID
        const targetId = href.replace("/", "");
        const element = document.getElementById(targetId);

        if (element) {
            // Offset for the sticky header height (80px for lg, 64px for mobile)
            const headerOffset = window.innerWidth >= 1024 ? 80 : 64;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    };

    return (
        <header
            className={`sticky top-0 z-50 w-full bg-white/92 backdrop-blur-sm border-b transition-all duration-300 ${scrolled
                    ? "border-border backdrop-blur-md shadow-[0_8px_24px_-12px_rgba(7,26,47,0.25)]"
                    : "border-border/50"
                }`}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
                {/* Logo */}
                <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-2.5 shrink-0"
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white transition-colors duration-300 group-hover:bg-accent">
                        <Printer size={18} strokeWidth={2} />
                    </span>
                    <span className="text-lg font-extrabold tracking-tight text-primary">
                        PRINT<span className="text-accent">X</span>
                    </span>
                </Link>

                {/* Desktop navigation */}
                <nav aria-label="Primary" className="hidden lg:flex">
                    <ul className="flex items-center gap-9">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <button
                                    onClick={() => handleNavClick(link.href)}
                                    className="group relative text-sm font-medium text-muted transition-colors duration-200 hover:text-primary cursor-pointer bg-transparent border-none p-0"
                                >
                                    {link.label}
                                    <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Right side */}
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        aria-label="Search"
                        className="hidden h-10 w-10 items-center justify-center rounded-full text-primary/70 transition-colors duration-200 hover:bg-surface hover:text-accent sm:inline-flex"
                    >
                        <Search size={18} />
                    </button>
                    <Link href="/contact" className="btn-accent hidden lg:inline-flex">
                        Contact Us
                    </Link>

                    {/* Mobile menu toggle */}
                    <button
                        type="button"
                        aria-label={open ? "Close menu" : "Open menu"}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        onClick={() => setOpen((prev) => !prev)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-primary transition-colors duration-200 hover:bg-surface lg:hidden"
                    >
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <div
                id="mobile-menu"
                className={`grid overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
            >
                <div className="overflow-hidden border-t border-border">
                    <ul className="flex flex-col gap-1 px-4 py-4 sm:px-6">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <button
                                    onClick={() => handleNavClick(link.href)}
                                    className="block w-full text-left rounded-lg px-3 py-3 text-base font-medium text-primary transition-colors duration-200 hover:bg-surface hover:text-accent bg-transparent border-none cursor-pointer"
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                    <div className="px-4 pb-6 sm:px-6">
                        <Link href="/buy" onClick={() => setOpen(false)} className="btn-accent w-full">
                            Buy Now
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}