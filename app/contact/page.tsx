"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";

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

export default function ContactPage() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        const id = requestAnimationFrame(() => setMounted(true));
        return () => cancelAnimationFrame(id);
    }, []);

    const content = useReveal<HTMLDivElement>();

    return (
        <>
            <Navbar />

            <main className="relative overflow-hidden bg-surface">
                {/* Subtle ambient background */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent/10 blur-[110px]"
                />

                <section className="relative py-20 lg:py-28">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        {/* Heading */}
                        <div className="mx-auto max-w-2xl text-center">
                            <div
                                className={`mb-3 flex items-center justify-center gap-3 transition-all duration-700 ease-out ${mounted ? "opacity-100" : "opacity-0"
                                    }`}
                            >
                                <span className="h-px w-8 bg-accent" />
                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                                    Contact Us
                                </span>
                                <span className="h-px w-8 bg-accent" />
                            </div>
                            <h1
                                style={{ transitionDelay: mounted ? "80ms" : "0ms" }}
                                className={`text-3xl font-extrabold tracking-tight text-primary transition-all duration-700 ease-out sm:text-4xl lg:text-5xl ${mounted
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-4 opacity-0"
                                    }`}
                            >
                                Let&apos;s Build Something{" "}
                                <span className="text-accent">Real.</span>
                            </h1>
                            <p
                                style={{ transitionDelay: mounted ? "160ms" : "0ms" }}
                                className={`mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted transition-all duration-700 ease-out sm:text-lg ${mounted
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-4 opacity-0"
                                    }`}
                            >
                                Have a question about PRINTX? Fill out the form and our team
                                will get back to you shortly.
                            </p>
                        </div>

                        {/* Two-column bordered layout */}
                        <div
                            ref={content.ref}
                            className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-5 lg:gap-6"
                        >
                            <div
                                className={`lg:col-span-2 transition-all duration-700 ease-out ${content.visible
                                        ? "translate-x-0 opacity-100"
                                        : "-translate-x-8 opacity-0"
                                    }`}
                            >
                                <ContactInfo />
                            </div>
                            <div
                                className={`lg:col-span-3 transition-all duration-700 ease-out ${content.visible
                                        ? "translate-x-0 opacity-100"
                                        : "translate-x-8 opacity-0"
                                    }`}
                                style={{ transitionDelay: content.visible ? "120ms" : "0ms" }}
                            >
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}