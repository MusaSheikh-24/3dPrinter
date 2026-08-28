import { Tag, Headphones, Briefcase, Clock, MapPin, type LucideIcon } from "lucide-react";

interface ContactOption {
    index: string;
    icon: LucideIcon;
    title: string;
    description: string;
    email: string;
}

const CONTACT_OPTIONS: ContactOption[] = [
    {
        index: "01",
        icon: Tag,
        title: "Sales",
        description: "Pricing, printers, or choosing the right setup.",
        email: "sales@printx.com",
    },
    {
        index: "02",
        icon: Headphones,
        title: "Support",
        description: "Setup, calibration, printing, or troubleshooting.",
        email: "support@printx.com",
    },
    {
        index: "03",
        icon: Briefcase,
        title: "Business",
        description: "Partnerships, manufacturing, or B2B solutions.",
        email: "hello@printx.com",
    },
];

export default function ContactInfo() {
    return (
        <div className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-primary">Contact Information</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
                Reach out to the right team and we&apos;ll get back to you as soon as
                possible.
            </p>

            <div className="mt-7 flex flex-col divide-y divide-border">
                {CONTACT_OPTIONS.map((option) => (
                    <a
                        key={option.title}
                        href={`mailto:${option.email}`}
                        className="group flex items-start gap-4 py-5 first:pt-0 last:pb-0"
                    >
                        <span className="text-sm font-semibold text-muted/40">
                            {option.index}
                        </span>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-primary transition-all duration-300 group-hover:bg-accent/10 group-hover:text-accent">
                            <option.icon size={17} strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-primary transition-colors duration-200 group-hover:text-accent">
                                {option.title}
                            </span>
                            <span className="mt-0.5 block text-sm text-muted">
                                {option.description}
                            </span>
                            <span className="mt-1.5 block text-sm font-medium text-accent">
                                {option.email}
                            </span>
                        </span>
                    </a>
                ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-6">
                <div className="flex items-start gap-2.5">
                    <Clock size={16} className="mt-0.5 shrink-0 text-accent" />
                    <div>
                        <div className="text-xs uppercase tracking-wide text-muted">
                            Response Time
                        </div>
                        <div className="text-sm font-semibold text-primary">
                            Within 24 hours
                        </div>
                    </div>
                </div>
                <div className="flex items-start gap-2.5">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
                    <div>
                        <div className="text-xs uppercase tracking-wide text-muted">
                            Location
                        </div>
                        <div className="text-sm font-semibold text-primary">
                            Global / Remote
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}