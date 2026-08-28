"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { preload } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const VIDEO_SRC = "/video/printx-hero.mp4";

const SLIDES = [
    {
        src: "https://images.pexels.com/photos/19835263/pexels-photo-19835263.jpeg",
        alt: "PRINTX 3D printer — front product view",
    },
    {
        src: "https://images.pexels.com/photos/17716911/pexels-photo-17716911.jpeg",
        alt: "PRINTX 3D printer — side engineering view",
    },
    {
        src: "https://images.pexels.com/photos/22491106/pexels-photo-22491106.jpeg",
        alt: "PRINTX 3D printer — close-up detail view",
    },
];

const SLIDE_DURATION = 4500;

const STATS = [
    { value: "500 mm/s", label: "Print Speed" },
    { value: "0.1 mm", label: "Precision" },
    { value: "320×320×350 mm", label: "Build Volume" },
    { value: "300°C", label: "Max Nozzle" },
];

export default function Hero() {
    // =========================================================
    // 1. SAB SE PEHLE: Saare Hooks
    // =========================================================
    const videoRef = useRef<HTMLVideoElement>(null);
    const hasStartedRef = useRef(false);

    const [isClient, setIsClient] = useState(false);
    const [hasVideoPlayed, setHasVideoPlayed] = useState(false);
    const [videoEnded, setVideoEnded] = useState(false);
    const [videoFailed, setVideoFailed] = useState(false);

    const [activeSlide, setActiveSlide] = useState(0);
    const [deferredSlidesReady, setDeferredSlidesReady] = useState(false);

    useEffect(() => {
        setIsClient(true);

        const played = sessionStorage.getItem("heroVideoPlayed") === "true";
        setHasVideoPlayed(played);

        if (played) {
            setVideoEnded(true);
        }
    }, []);

    const showCarousel = hasVideoPlayed || videoEnded || videoFailed;

    preload(VIDEO_SRC, { as: "video", fetchPriority: "high" });

    // FIX: Video ko tab tak play karne ki koshish nahi karein jab tak wo buffer na ho jaye
    useEffect(() => {
        if (hasVideoPlayed) return;

        const video = videoRef.current;
        if (!video || hasStartedRef.current) return;

        hasStartedRef.current = true;

        const attemptPlay = async () => {
            try {
                // Agar video abhi ready nahi hai (readyState < 2), to 'canplay' event ka intezar karein
                if (video.readyState < 2) {
                    await new Promise<void>((resolve) => {
                        const handleCanPlay = () => {
                            video.removeEventListener('canplay', handleCanPlay);
                            resolve();
                        };
                        video.addEventListener('canplay', handleCanPlay);
                    });
                }

                // Ab video play karein
                if (video.paused) {
                    await video.play();
                }
            } catch (error) {
                console.warn("Video play failed, falling back to carousel:", error);
                setVideoFailed(true);
                sessionStorage.setItem("heroVideoPlayed", "true");
            }
        };

        attemptPlay();
    }, [hasVideoPlayed]);

    useEffect(() => {
        if (videoEnded || videoFailed) {
            sessionStorage.setItem("heroVideoPlayed", "true");
        }
    }, [videoEnded, videoFailed]);

    useEffect(() => {
        const schedule =
            window.requestIdleCallback?.bind(window) ??
            ((cb: () => void) => window.setTimeout(cb, 200));
        const cancel =
            window.cancelIdleCallback?.bind(window) ?? window.clearTimeout.bind(window);
        const id = schedule(() => setDeferredSlidesReady(true));
        return () => cancel(id as never);
    }, []);

    useEffect(() => {
        if (!showCarousel) return;
        const timer = setTimeout(() => {
            setActiveSlide((prev) => (prev + 1) % SLIDES.length);
        }, SLIDE_DURATION);
        return () => clearTimeout(timer);
    }, [showCarousel, activeSlide]);

    const goToSlide = useCallback((index: number) => {
        setActiveSlide(index);
    }, []);

    const goPrev = useCallback(() => {
        setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    }, []);

    const goNext = useCallback(() => {
        setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, []);

    // =========================================================
    // 2. Conditional return SAB SE AAKHIR mein (Flash prevent karne ke liye)
    // =========================================================
    if (!isClient) {
        return (
            <section className="relative w-full min-h-svh lg:min-h-screen overflow-hidden bg-primary" />
        );
    }

    // =========================================================
    // 3. Main JSX Return
    // =========================================================
    return (
        <section className="relative w-full min-h-svh lg:min-h-screen overflow-hidden bg-primary">
            {/* STAGE 1 — Background video */}
            <div
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${showCarousel ? "opacity-0 pointer-events-none" : "opacity-100"
                    }`}
            >
                <video
                    ref={videoRef}
                    className="h-full w-full object-cover"
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    disableRemotePlayback
                    onEnded={() => setVideoEnded(true)}
                    onError={() => setVideoFailed(true)}
                    aria-hidden="true"
                >
                    <source src={VIDEO_SRC} type="video/mp4" />
                </video>
            </div>

            {/* STAGE 2 — Three-image carousel */}
            <div
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${showCarousel ? "opacity-100" : "opacity-0"
                    }`}
            >
                {SLIDES.map((slide, index) => {
                    const shouldRender = index === 0 || deferredSlidesReady;
                    return (
                        <div
                            key={slide.src}
                            className={`absolute inset-0 transition-all duration-1600 ease-out ${index === activeSlide
                                    ? "opacity-100 scale-100"
                                    : "opacity-0 scale-[1.04]"
                                }`}
                        >
                            {shouldRender && (
                                <Image
                                    src={slide.src}
                                    alt={slide.alt}
                                    fill
                                    sizes="100vw"
                                    priority={index === 0}
                                    className="object-cover"
                                />
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Navy overlay for readability */}
            <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/50 to-primary/10" />
            <div className="absolute inset-0 bg-linear-to-r from-primary/70 via-primary/20 to-transparent" />
            <div className="absolute inset-0 bg-noise opacity-[0.04] mix-blend-overlay pointer-events-none" />

            {/* CONTENT */}
            <div className="relative z-10 mx-auto flex h-full min-h-svh lg:min-h-screen w-full max-w-7xl flex-col justify-center px-4 pt-24 pb-16 sm:px-6 lg:px-8">
                <div className="mb-5 flex items-center gap-3">
                    <span className="h-px w-8 bg-accent" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm">
                        Precision Engineered 3D Printing
                    </span>
                </div>
                <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                    Build Your Ideas.
                    <br />
                    <span className="text-accent">Print The Future.</span>
                </h1>
                <p className="mt-6 max-w-150 text-base leading-relaxed text-white/70 sm:text-lg">
                    Professional 3D printing technology built for creators, engineers,
                    designers, and innovators.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <a
                        href="#products"
                        className="inline-flex items-center justify-center rounded-lg bg-accent px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-6px_rgba(40,169,255,0.5)]"
                    >
                        Explore Printer
                    </a>
                    <a
                        href="#technology"
                        className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/50 hover:bg-white/10"
                    >
                        Watch Technology
                    </a>
                </div>
                <div className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-6 sm:mt-16 sm:grid-cols-4 sm:gap-8">
                    {STATS.map((stat) => (
                        <div key={stat.label}>
                            <div className="text-lg font-bold text-white sm:text-xl">
                                {stat.value}
                            </div>
                            <div className="mt-1 text-[11px] uppercase tracking-wider text-white/50 sm:text-xs">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CAROUSEL CONTROLS */}
            <div
                className={`absolute inset-x-0 bottom-6 z-20 flex items-center justify-center gap-6 transition-opacity duration-700 sm:bottom-8 ${showCarousel ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
            >
                <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={goPrev}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                    <ChevronLeft size={16} />
                </button>
                <div className="flex items-center gap-2">
                    {SLIDES.map((slide, index) => (
                        <button
                            key={slide.src}
                            type="button"
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={index === activeSlide}
                            onClick={() => goToSlide(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${index === activeSlide
                                    ? "w-6 bg-accent"
                                    : "w-2 bg-white/40 hover:bg-white/60"
                                }`}
                        />
                    ))}
                </div>
                <button
                    type="button"
                    aria-label="Next slide"
                    onClick={goNext}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                    <ChevronRight size={16} />
                </button>
            </div>
        </section>
    );
}