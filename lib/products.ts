export interface Product {
    slug: string;
    name: string;
    tagline: string;
    tag: string;
    price: number;
    compareAt?: number;
    rating: number;
    reviewCount: number;
    sku: string;
    description: string;
    images: string[];
    keySpecs: { icon: IconName; value: string; label: string }[];
    features: { icon: IconName; text: string; desc: string }[];
    fullSpecs: { group: string; items: [string, string][] }[];
    included: string[];
    reviews: {
        name: string;
        rating: number;
        date: string;
        title: string;
        body: string;
    }[];
}

export type IconName =
    | "Gauge"
    | "Ruler"
    | "Box"
    | "Thermometer"
    | "Cpu"
    | "Zap"
    | "Shield"
    | "Sparkles"
    | "Wifi"
    | "Volume2";

const SHARED_FEATURES: { icon: IconName; text: string; desc: string }[] = [
    { icon: "Cpu", text: "AI Auto Calibration", desc: "Self-tunes every print" },
    { icon: "Zap", text: "Automatic Bed Leveling", desc: "Zero manual setup" },
    { icon: "Shield", text: "Multi-Material Support", desc: "PLA, ABS, PETG & more" },
    { icon: "Sparkles", text: "Real-Time Monitoring", desc: "Track from anywhere" },
    { icon: "Wifi", text: "Wi-Fi & App Control", desc: "Print from your phone" },
    { icon: "Volume2", text: "Ultra-Quiet Operation", desc: "Under 50dB while printing" },
];

const SHARED_REVIEWS = [
    {
        name: "Daniel R.",
        rating: 5,
        date: "2 weeks ago",
        title: "Best printer I've owned",
        body: "Calibration is genuinely automatic — printed my first part with zero adjustments. Build quality feels industrial.",
    },
    {
        name: "Priya M.",
        rating: 5,
        date: "1 month ago",
        title: "Whisper quiet, incredibly precise",
        body: "Runs in my home office without any noise complaints. Tolerances are tight enough for functional prototypes.",
    },
    {
        name: "Jonas K.",
        rating: 4,
        date: "1 month ago",
        title: "Great value for the specs",
        body: "Setup took 15 minutes. Only wish the touchscreen UI was a bit faster, but the print quality more than makes up for it.",
    },
];

const optimizeImg = (url: string) =>
    `${url}?auto=compress&cs=tinysrgb&w=1200&h=1200`;

export const PRODUCTS: Product[] = [
    {
        slug: "x1-pro",
        name: "PRINTX X1 Pro",
        tagline: "Professional 3D Printer",
        tag: "Professional",
        price: 799,
        compareAt: 949,
        rating: 4.9,
        reviewCount: 1284,
        sku: "X1-PRO-2024",
        description:
            "Precision engineering meets intelligent automation. The PRINTX X1 Pro is built for creators, engineers, and businesses who demand speed, accuracy, and reliability in every layer — turning ambitious ideas into physical products, faster.",
        images: [
            optimizeImg("https://images.pexels.com/photos/17716910/pexels-photo-17716910.jpeg"), // FIRST = Featured card
            optimizeImg("https://images.pexels.com/photos/19783063/pexels-photo-19783063.jpeg"),
            optimizeImg("https://images.pexels.com/photos/19583534/pexels-photo-19583534.jpeg"),
        ],
        keySpecs: [
            { icon: "Gauge", value: "500 mm/s", label: "Max Speed" },
            { icon: "Ruler", value: "0.1 mm", label: "Precision" },
            { icon: "Box", value: "320×320×350", label: "Build (mm)" },
            { icon: "Thermometer", value: "300°C", label: "Nozzle Temp" },
        ],
        features: SHARED_FEATURES,
        fullSpecs: [
            {
                group: "Printing",
                items: [
                    ["Technology", "FDM (Fused Deposition Modeling)"],
                    ["Max Print Speed", "500 mm/s"],
                    ["Layer Resolution", "0.1 mm – 0.4 mm"],
                    ["Nozzle Diameter", "0.4 mm (0.2 / 0.6 / 0.8 optional)"],
                    ["Max Nozzle Temp", "300°C"],
                    ["Max Bed Temp", "110°C"],
                ],
            },
            {
                group: "Build",
                items: [
                    ["Build Volume", "320 × 320 × 350 mm"],
                    ["Frame", "Full-metal CoreXY structure"],
                    ["Bed Surface", "PEI Flex Plate"],
                    ["Leveling", "Automatic 25-point mesh"],
                ],
            },
            {
                group: "Connectivity",
                items: [
                    ["Connectivity", "Wi-Fi, USB, Ethernet"],
                    ["Control", "4.3\" Touchscreen + Mobile App"],
                    ["Monitoring", "Built-in HD camera"],
                ],
            },
            {
                group: "General",
                items: [
                    ["Dimensions", "480 × 460 × 560 mm"],
                    ["Net Weight", "16.5 kg"],
                    ["Rated Power", "350W"],
                    ["Sound Level", "< 50 dB"],
                ],
            },
        ],
        included: [
            "PRINTX X1 Pro Unit",
            "PEI Flex Build Plate",
            "1kg PLA Filament Sample",
            "Tool Kit & Spare Nozzles",
            "USB Cable & Power Cord",
            "Quick Start Guide",
        ],
        reviews: SHARED_REVIEWS,
    },
    {
        slug: "x1-mini",
        name: "PRINTX X1 Mini",
        tagline: "Compact 3D Printer",
        tag: "Compact",
        price: 449,
        rating: 4.6,
        reviewCount: 820,
        sku: "X1-MINI-2024",
        description:
            "A compact, budget-friendly printer without compromising on precision. Perfect for hobbyists, students, and small workspaces that still demand reliable results.",
        images: [
            optimizeImg("https://images.pexels.com/photos/33977799/pexels-photo-33977799.jpeg"), // FIRST = Card image
            optimizeImg("https://images.pexels.com/photos/20877039/pexels-photo-20877039.jpeg"),
            optimizeImg("https://images.pexels.com/photos/30720501/pexels-photo-30720501.jpeg"),
            optimizeImg("https://images.pexels.com/photos/11259689/pexels-photo-11259689.jpeg"),
        ],
        keySpecs: [
            { icon: "Gauge", value: "300 mm/s", label: "Max Speed" },
            { icon: "Ruler", value: "0.1 mm", label: "Precision" },
            { icon: "Box", value: "180×180×200", label: "Build (mm)" },
            { icon: "Thermometer", value: "260°C", label: "Nozzle Temp" },
        ],
        features: SHARED_FEATURES,
        fullSpecs: [
            {
                group: "Printing",
                items: [
                    ["Technology", "FDM"],
                    ["Max Print Speed", "300 mm/s"],
                    ["Layer Resolution", "0.1 mm – 0.3 mm"],
                    ["Max Nozzle Temp", "260°C"],
                    ["Max Bed Temp", "90°C"],
                ],
            },
            {
                group: "Build",
                items: [
                    ["Build Volume", "180 × 180 × 200 mm"],
                    ["Frame", "Aluminum extrusion"],
                    ["Bed Surface", "PEI Flex Plate"],
                    ["Leveling", "Automatic 9-point mesh"],
                ],
            },
            {
                group: "Connectivity",
                items: [
                    ["Connectivity", "Wi-Fi, USB"],
                    ["Control", "2.8\" Touchscreen"],
                ],
            },
            {
                group: "General",
                items: [
                    ["Dimensions", "320 × 300 × 380 mm"],
                    ["Net Weight", "7.2 kg"],
                    ["Rated Power", "180W"],
                    ["Sound Level", "< 52 dB"],
                ],
            },
        ],
        included: [
            "PRINTX X1 Mini Unit",
            "PEI Flex Build Plate",
            "500g PLA Filament Sample",
            "Basic Tool Kit",
            "USB Cable & Power Cord",
            "Quick Start Guide",
        ],
        reviews: SHARED_REVIEWS,
    },
    {
        slug: "x1-studio",
        name: "PRINTX X1 Studio",
        tagline: "Enclosed 3D Printer",
        tag: "Enclosed",
        price: 999,
        rating: 4.9,
        reviewCount: 1400,
        sku: "X1-STUDIO-2024",
        description:
            "A fully enclosed chamber for consistent temperatures and cleaner prints with advanced materials like ABS and Nylon. Studio-grade results, every time.",
        images: [
            optimizeImg("https://images.pexels.com/photos/31137459/pexels-photo-31137459.jpeg"), // FIRST = Card image
            optimizeImg("https://images.pexels.com/photos/24251692/pexels-photo-24251692.jpeg"),
            optimizeImg("https://images.pexels.com/photos/19987744/pexels-photo-19987744.jpeg"),
            optimizeImg("https://images.pexels.com/photos/35063297/pexels-photo-35063297.jpeg"),
        ],
        keySpecs: [
            { icon: "Gauge", value: "450 mm/s", label: "Max Speed" },
            { icon: "Ruler", value: "0.1 mm", label: "Precision" },
            { icon: "Box", value: "300×300×320", label: "Build (mm)" },
            { icon: "Thermometer", value: "300°C", label: "Nozzle Temp" },
        ],
        features: SHARED_FEATURES,
        fullSpecs: [
            {
                group: "Printing",
                items: [
                    ["Technology", "FDM"],
                    ["Max Print Speed", "450 mm/s"],
                    ["Layer Resolution", "0.1 mm – 0.4 mm"],
                    ["Max Nozzle Temp", "300°C"],
                    ["Max Bed Temp", "110°C"],
                    ["Chamber", "Fully enclosed, heated"],
                ],
            },
            {
                group: "Build",
                items: [
                    ["Build Volume", "300 × 300 × 320 mm"],
                    ["Frame", "Full-metal CoreXY structure"],
                    ["Bed Surface", "PEI Flex Plate"],
                    ["Leveling", "Automatic 25-point mesh"],
                ],
            },
            {
                group: "Connectivity",
                items: [
                    ["Connectivity", "Wi-Fi, USB, Ethernet"],
                    ["Control", "4.3\" Touchscreen + App"],
                    ["Monitoring", "Built-in HD camera"],
                ],
            },
            {
                group: "General",
                items: [
                    ["Dimensions", "460 × 440 × 540 mm"],
                    ["Net Weight", "18 kg"],
                    ["Rated Power", "400W"],
                    ["Sound Level", "< 48 dB"],
                ],
            },
        ],
        included: [
            "PRINTX X1 Studio Unit",
            "PEI Flex Build Plate",
            "1kg PLA Filament Sample",
            "Tool Kit & Spare Nozzles",
            "USB Cable & Power Cord",
            "Quick Start Guide",
        ],
        reviews: SHARED_REVIEWS,
    },
    {
        slug: "x1-ultra",
        name: "PRINTX X1 Ultra",
        tagline: "Industrial 3D Printer",
        tag: "Industrial",
        price: 1499,
        rating: 4.8,
        reviewCount: 615,
        sku: "X1-ULTRA-2024",
        description:
            "Massive build volume and industrial-grade components for production-scale printing. Built for teams that need reliability at scale.",
        images: [
            optimizeImg("https://images.pexels.com/photos/12656436/pexels-photo-12656436.jpeg"), // FIRST = Card image (printer mechanism)
            optimizeImg("https://images.pexels.com/photos/30640195/pexels-photo-30640195.jpeg"),
            optimizeImg("https://images.pexels.com/photos/22491105/pexels-photo-22491105.jpeg"),
            optimizeImg("https://images.pexels.com/photos/15686999/pexels-photo-15686999.jpeg"),
        ],
        keySpecs: [
            { icon: "Gauge", value: "600 mm/s", label: "Max Speed" },
            { icon: "Ruler", value: "0.08 mm", label: "Precision" },
            { icon: "Box", value: "400×400×450", label: "Build (mm)" },
            { icon: "Thermometer", value: "320°C", label: "Nozzle Temp" },
        ],
        features: SHARED_FEATURES,
        fullSpecs: [
            {
                group: "Printing",
                items: [
                    ["Technology", "FDM"],
                    ["Max Print Speed", "600 mm/s"],
                    ["Layer Resolution", "0.08 mm – 0.4 mm"],
                    ["Max Nozzle Temp", "320°C"],
                    ["Max Bed Temp", "120°C"],
                    ["Chamber", "Fully enclosed, heated"],
                ],
            },
            {
                group: "Build",
                items: [
                    ["Build Volume", "400 × 400 × 450 mm"],
                    ["Frame", "Reinforced steel CoreXY"],
                    ["Bed Surface", "PEI Flex Plate"],
                    ["Leveling", "Automatic 49-point mesh"],
                ],
            },
            {
                group: "Connectivity",
                items: [
                    ["Connectivity", "Wi-Fi, USB, Ethernet"],
                    ["Control", "7\" Touchscreen + App"],
                    ["Monitoring", "Dual HD cameras"],
                ],
            },
            {
                group: "General",
                items: [
                    ["Dimensions", "580 × 560 × 680 mm"],
                    ["Net Weight", "28 kg"],
                    ["Rated Power", "550W"],
                    ["Sound Level", "< 52 dB"],
                ],
            },
        ],
        included: [
            "PRINTX X1 Ultra Unit",
            "PEI Flex Build Plate",
            "2kg PLA Filament Sample",
            "Pro Tool Kit & Spare Nozzles",
            "USB Cable & Power Cord",
            "Quick Start Guide",
        ],
        reviews: SHARED_REVIEWS,
    },
];

export function getProductBySlug(slug: string): Product | undefined {
    return PRODUCTS.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
    return PRODUCTS.map((p) => p.slug);
}