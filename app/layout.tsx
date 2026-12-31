import type { Metadata } from "next";
import "./globals.css";
import { site } from "../lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Richard Allen Lee · Kiah Aviyu — The Living Library",
    template: "%s | Kiah Aviyu",
  },
  description:
    "Kiah Aviyu is the pen name of Richard Allen Lee. Explore books published under both names in the Living Library.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.domain,
    siteName: site.name,
    title: "Richard Allen Lee · Kiah Aviyu — The Living Library",
    description: "The author bookstore and literary worlds of Richard Allen Lee, writing also as Kiah Aviyu.",
    images: [
      {
        url: "/brand/living-gate-hero.jpg",
        width: 1672,
        height: 941,
        alt: "A luminous navy-and-gold gateway opening from a book",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Richard Allen Lee · Kiah Aviyu — The Living Library",
    description: "Author · Mystical Science · Living Library",
    images: ["/brand/living-gate-hero.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
