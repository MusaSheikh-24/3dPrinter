import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getAllSlugs, PRODUCTS } from "@/lib/products";
import ProductDetailClient from "@/components/ProductDetailClient";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        return { title: "Product Not Found | PRINTX" };
    }

    return {
        title: `${product.name} — ${product.tagline} | PRINTX`,
        description: product.description,
        openGraph: {
            title: `${product.name} | PRINTX`,
            description: product.description,
            images: [{ url: product.images[0] }],
        },
    };
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3);

    return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}