"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Star,
    ShoppingCart,
    Heart,
    Share2,
    Truck,
    Shield,
    RotateCcw,
    Check,
    Minus,
    Plus,
    ChevronLeft,
    ChevronRight,
    ArrowUpRight,
    ArrowLeft,
    Package,
    MessageSquare,
    Gauge,
    Ruler,
    Box,
    Thermometer,
    Cpu,
    Zap,
    Sparkles,
    Wifi,
    Volume2,
    type LucideIcon,
} from "lucide-react";
import type { Product, IconName } from "@/lib/products";

const ICON_MAP: Record<IconName, LucideIcon> = {
    Gauge,
    Ruler,
    Box,
    Thermometer,
    Cpu,
    Zap,
    Shield,
    Sparkles,
    Wifi,
    Volume2,
};

function resolveIcon(name: IconName): LucideIcon {
    return ICON_MAP[name];
}

const TABS = ["Overview", "Specifications", "In the Box", "Reviews"] as const;
const RATING_BREAKDOWN = [
    { stars: 5, pct: 82 },
    { stars: 4, pct: 12 },
    { stars: 3, pct: 4 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 1 },
];

export default function ProductDetailClient({
    product,
    relatedProducts,
}: {
    product: Product;
    relatedProducts: Product[];
}) {
    const [activeImage, setActiveImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Overview");
    const [isWishlisted, setIsWishlisted] = useState(false);

    const discountPct = product.compareAt
        ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
        : 0;

    return (
        <section className="relative w-full bg-surface pb-20 pt-6 lg:pb-16 lg:pt-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Back link + breadcrumb */}
                <div className="mb-6 flex items-center justify-between gap-4">
                    <Link
                        href="/#products"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
                    >
                        <ArrowLeft size={15} />
                        Back to Products
                    </Link>
                    <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-xs text-muted sm:flex">
                        <Link href="/" className="transition-colors hover:text-accent">Home</Link>
                        <span>/</span>
                        <Link href="/#products" className="transition-colors hover:text-accent">Products</Link>
                        <span>/</span>
                        <span className="font-medium text-primary">{product.name}</span>
                    </nav>
                </div>

                {/* Top section: gallery + info */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
                    {/* Gallery */}
                    <div className="flex flex-col gap-4">
                        <div className="group relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-white shadow-[0_20px_50px_-24px_rgba(7,26,47,0.2)]">
                            <Image
                                src={product.images[activeImage]}
                                alt={`${product.name} view ${activeImage + 1}`}
                                fill
                                sizes="(min-width: 1024px) 45vw, 90vw"
                                priority
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            {discountPct > 0 && (
                                <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                                    -{discountPct}%
                                </span>
                            )}
                            <button
                                type="button"
                                onClick={() => setIsWishlisted((v) => !v)}
                                aria-label="Add to wishlist"
                                aria-pressed={isWishlisted}
                                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/90 text-primary backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:text-accent"
                            >
                                <Heart
                                    size={17}
                                    className={isWishlisted ? "fill-accent text-accent" : ""}
                                />
                            </button>
                            {product.images.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveImage((i) =>
                                                i === 0 ? product.images.length - 1 : i - 1
                                            )
                                        }
                                        aria-label="Previous image"
                                        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/90 text-primary opacity-0 backdrop-blur-sm transition-all duration-200 hover:text-accent group-hover:opacity-100"
                                    >
                                        <ChevronLeft size={16} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setActiveImage((i) =>
                                                i === product.images.length - 1 ? 0 : i + 1
                                            )
                                        }
                                        aria-label="Next image"
                                        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/90 text-primary opacity-0 backdrop-blur-sm transition-all duration-200 hover:text-accent group-hover:opacity-100"
                                    >
                                        <ChevronRight size={16} />
                                    </button>
                                </>
                            )}
                        </div>
                        {product.images.length > 1 && (
                            <div className="flex gap-3">
                                {product.images.map((img, i) => (
                                    <button
                                        key={img + i}
                                        type="button"
                                        onClick={() => setActiveImage(i)}
                                        aria-label={`View image ${i + 1}`}
                                        className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition-all duration-200 sm:h-20 sm:w-20 ${activeImage === i
                                                ? "border-accent shadow-md"
                                                : "border-border hover:border-accent/40 hover:scale-105"
                                            }`}
                                    >
                                        <Image
                                            src={img}
                                            alt=""
                                            fill
                                            sizes="80px"
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Info panel */}
                    <div className="flex flex-col">
                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
                            {product.tagline}
                        </span>
                        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                            {product.name}
                        </h1>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        className={
                                            i < Math.round(product.rating)
                                                ? "fill-amber-400 text-amber-400"
                                                : "text-border"
                                        }
                                    />
                                ))}
                            </div>
                            <span className="text-sm font-semibold text-primary">
                                {product.rating}
                            </span>
                            <button
                                onClick={() => setActiveTab("Reviews")}
                                className="text-sm text-muted transition-colors hover:text-accent"
                            >
                                ({product.reviewCount.toLocaleString()} reviews)
                            </button>
                            <span className="h-1 w-1 rounded-full bg-border" />
                            <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600">
                                <Check size={14} />
                                In Stock
                            </span>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                            {product.description}
                        </p>

                        {/* Price */}
                        <div className="mt-6 flex items-baseline gap-2.5">
                            <span className="text-4xl font-extrabold text-primary">
                                ${product.price}
                            </span>
                            {product.compareAt && (
                                <>
                                    <span className="text-lg font-medium text-muted line-through">
                                        ${product.compareAt}
                                    </span>
                                    <span className="rounded-md bg-accent/10 px-2 py-0.5 text-xs font-bold text-accent">
                                        Save ${product.compareAt - product.price}
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Quantity + actions */}
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <div className="flex items-center rounded-lg border border-border bg-white">
                                <button
                                    type="button"
                                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                    aria-label="Decrease quantity"
                                    className="flex h-12 w-11 items-center justify-center text-primary transition-colors hover:text-accent"
                                >
                                    <Minus size={15} />
                                </button>
                                <span className="w-8 text-center text-sm font-bold text-primary">
                                    {quantity}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setQuantity((q) => q + 1)}
                                    aria-label="Increase quantity"
                                    className="flex h-12 w-11 items-center justify-center text-primary transition-colors hover:text-accent"
                                >
                                    <Plus size={15} />
                                </button>
                            </div>
                            <button
                                type="button"
                                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg border border-primary/15 bg-white px-6 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-md"
                            >
                                <ShoppingCart size={16} />
                                Add to Cart
                            </button>
                            <a
                                href="#buy"
                                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-6px_rgba(40,169,255,0.5)]"
                            >
                                Buy Now
                                <ArrowUpRight size={16} />
                            </a>
                        </div>

                        <button
                            type="button"
                            className="mt-3 inline-flex items-center gap-1.5 self-start text-xs font-medium text-muted transition-colors hover:text-accent"
                        >
                            <Share2 size={13} />
                            Share this product
                        </button>

                        {/* Trust badges */}
                        <div className="mt-7 grid grid-cols-3 gap-3 border-t border-border pt-6">
                            <div className="flex flex-col items-center gap-1.5 rounded-xl p-2 text-center transition-colors hover:bg-surface">
                                <Truck size={18} className="text-accent" />
                                <span className="text-[11px] font-medium text-muted">
                                    Free Shipping
                                </span>
                            </div>
                            <div className="flex flex-col items-center gap-1.5 rounded-xl p-2 text-center transition-colors hover:bg-surface">
                                <Shield size={18} className="text-accent" />
                                <span className="text-[11px] font-medium text-muted">
                                    2-Year Warranty
                                </span>
                            </div>
                            <div className="flex flex-col items-center gap-1.5 rounded-xl p-2 text-center transition-colors hover:bg-surface">
                                <RotateCcw size={18} className="text-accent" />
                                <span className="text-[11px] font-medium text-muted">
                                    30-Day Returns
                                </span>
                            </div>
                        </div>
                        <p className="mt-4 text-[11px] text-muted">SKU: {product.sku}</p>
                    </div>
                </div>

                {/* Key specs strip */}
                <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:mt-16">
                    {product.keySpecs.map((spec) => {
                        const Icon = resolveIcon(spec.icon);
                        return (
                            <div
                                key={spec.label}
                                className="group flex flex-col gap-2 rounded-2xl border border-border bg-white p-4 transition-all duration-200 hover:border-accent/40 hover:shadow-lg"
                            >
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent transition-transform duration-200 group-hover:scale-110">
                                    <Icon size={16} />
                                </span>
                                <div className="text-base font-bold text-primary">{spec.value}</div>
                                <div className="text-[11px] uppercase tracking-wide text-muted">
                                    {spec.label}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Tabs */}
                <div className="mt-12 lg:mt-16">
                    <div className="flex gap-1 overflow-x-auto border-b border-border">
                        {TABS.map((tab) => (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setActiveTab(tab)}
                                className={`relative shrink-0 px-4 py-3 text-sm font-semibold transition-colors duration-200 ${activeTab === tab
                                        ? "text-accent"
                                        : "text-muted hover:text-primary"
                                    }`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-accent" />
                                )}
                            </button>
                        ))}
                    </div>
                    <div className="mt-8">
                        {/* Overview */}
                        {activeTab === "Overview" && (
                            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                                <div>
                                    <h3 className="text-lg font-bold text-primary">
                                        Why choose the {product.name}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {product.description}
                                    </p>
                                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        {product.features.map((feature) => {
                                            const Icon = resolveIcon(feature.icon);
                                            return (
                                                <div
                                                    key={feature.text}
                                                    className="flex items-start gap-2.5 rounded-xl border border-border bg-white p-3.5 transition-all duration-200 hover:border-accent/40 hover:shadow-md"
                                                >
                                                    <Icon
                                                        size={16}
                                                        className="mt-0.5 shrink-0 text-accent"
                                                    />
                                                    <div>
                                                        <div className="text-sm font-medium text-primary">
                                                            {feature.text}
                                                        </div>
                                                        <div className="text-xs text-muted">
                                                            {feature.desc}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="relative h-64 overflow-hidden rounded-3xl border border-border bg-white sm:h-full">
                                    <Image
                                        src={product.images[1] ?? product.images[0]}
                                        alt={`${product.name} in use`}
                                        fill
                                        sizes="(min-width: 1024px) 45vw, 90vw"
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Specifications */}
                        {activeTab === "Specifications" && (
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                {product.fullSpecs.map((group) => (
                                    <div
                                        key={group.group}
                                        className="rounded-2xl border border-border bg-white p-5"
                                    >
                                        <h4 className="text-sm font-bold uppercase tracking-wide text-accent">
                                            {group.group}
                                        </h4>
                                        <dl className="mt-3 divide-y divide-border">
                                            {group.items.map(([label, value]) => (
                                                <div
                                                    key={label}
                                                    className="flex items-center justify-between gap-4 py-2.5 text-sm"
                                                >
                                                    <dt className="text-muted">{label}</dt>
                                                    <dd className="text-right font-semibold text-primary">
                                                        {value}
                                                    </dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* In the Box */}
                        {activeTab === "In the Box" && (
                            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                                <div className="relative h-64 overflow-hidden rounded-3xl border border-border bg-white sm:h-80">
                                    <Image
                                        src={product.images[2] ?? product.images[0]}
                                        alt={`What's included with the ${product.name}`}
                                        fill
                                        sizes="(min-width: 1024px) 45vw, 90vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="rounded-2xl border border-border bg-white p-6">
                                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-accent">
                                        <Package size={16} />
                                        Package Contents
                                    </div>
                                    <ul className="mt-4 space-y-3">
                                        {product.included.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-center gap-2.5 text-sm text-primary"
                                            >
                                                <Check size={15} className="text-accent" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {/* Reviews */}
                        {activeTab === "Reviews" && (
                            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                                <div className="rounded-2xl border border-border bg-white p-6 lg:col-span-1">
                                    <div className="text-4xl font-extrabold text-primary">
                                        {product.rating}
                                    </div>
                                    <div className="mt-1 flex items-center gap-1">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star
                                                key={i}
                                                size={15}
                                                className={
                                                    i < Math.round(product.rating)
                                                        ? "fill-amber-400 text-amber-400"
                                                        : "text-border"
                                                }
                                            />
                                        ))}
                                    </div>
                                    <p className="mt-1 text-xs text-muted">
                                        Based on {product.reviewCount.toLocaleString()} reviews
                                    </p>
                                    <div className="mt-5 space-y-2">
                                        {RATING_BREAKDOWN.map((row) => (
                                            <div
                                                key={row.stars}
                                                className="flex items-center gap-2.5 text-xs"
                                            >
                                                <span className="w-8 shrink-0 text-muted">
                                                    {row.stars}★
                                                </span>
                                                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface">
                                                    <div
                                                        className="h-full rounded-full bg-accent"
                                                        style={{ width: `${row.pct}%` }}
                                                    />
                                                </div>
                                                <span className="w-8 shrink-0 text-right text-muted">
                                                    {row.pct}%
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-primary/15 bg-white px-4 py-2.5 text-sm font-semibold text-primary transition-all duration-300 hover:border-accent/40 hover:text-accent"
                                    >
                                        <MessageSquare size={14} />
                                        Write a Review
                                    </button>
                                </div>
                                <div className="space-y-4 lg:col-span-2">
                                    {product.reviews.map((review) => (
                                        <div
                                            key={review.name + review.title}
                                            className="rounded-2xl border border-border bg-white p-5 transition-all duration-200 hover:shadow-md"
                                        >
                                            <div className="flex items-center justify-between gap-3">
                                                <div className="flex items-center gap-1">
                                                    {Array.from({ length: 5 }).map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            size={13}
                                                            className={
                                                                i < review.rating
                                                                    ? "fill-amber-400 text-amber-400"
                                                                    : "text-border"
                                                            }
                                                        />
                                                    ))}
                                                </div>
                                                <span className="text-xs text-muted">
                                                    {review.date}
                                                </span>
                                            </div>
                                            <h5 className="mt-2.5 text-sm font-bold text-primary">
                                                {review.title}
                                            </h5>
                                            <p className="mt-1.5 text-sm leading-relaxed text-muted">
                                                {review.body}
                                            </p>
                                            <p className="mt-3 text-xs font-semibold text-primary">
                                                — {review.name}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Related products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-16 border-t border-border pt-10 lg:mt-20">
                        <h4 className="text-lg font-bold text-primary sm:text-xl">
                            You Might Also Like
                        </h4>
                        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {relatedProducts.map((rp) => (
                                <Link
                                    key={rp.slug}
                                    href={`/product/${rp.slug}`}
                                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_16px_36px_-16px_rgba(7,26,47,0.22)]"
                                >
                                    <div className="relative h-44 w-full overflow-hidden bg-surface">
                                        <Image
                                            src={rp.images[0]}
                                            alt={rp.name}
                                            fill
                                            sizes="(min-width: 1024px) 30vw, 90vw"
                                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-linear-to-t from-primary/70 via-transparent to-transparent" />
                                        <span className="absolute bottom-3 left-3 rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                                            {rp.tag}
                                        </span>
                                    </div>
                                    <div className="flex flex-1 flex-col p-4">
                                        <h5 className="text-sm font-semibold text-primary">
                                            {rp.name}
                                        </h5>
                                        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                                            <span className="text-sm font-bold text-primary">
                                                ${rp.price}
                                            </span>
                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-primary transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                                                <ArrowUpRight size={13} />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Sticky mobile buy bar */}
            <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] backdrop-blur-md sm:hidden">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <div className="text-[10px] uppercase tracking-wide text-muted">
                            {product.name}
                        </div>
                        <div className="text-lg font-extrabold text-primary">
                            ${product.price}
                        </div>
                    </div>
                    <a
                        href="#buy"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_10px_30px_-6px_rgba(40,169,255,0.5)]"
                    >
                        Buy Now
                        <ArrowUpRight size={15} />
                    </a>
                </div>
            </div>
        </section>
    );
}