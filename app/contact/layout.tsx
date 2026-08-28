import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact PRINTX | 3D Printing Technology",
    description:
        "Get in touch with PRINTX for 3D printer information, technical support, business solutions, and project inquiries.",
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}