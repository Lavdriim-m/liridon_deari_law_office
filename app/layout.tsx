import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.liridondeari.com"
  ),
  title: {
    default: "Avokat Liridon Deari",
    template: "%s — Avokat Liridon Deari",
  },
  description:
    "Zyra e avokatisë Liridon Deari — Gostivar. Shërbime juridike me diskrecion, saktësi, dhe vëmendje individuale.",
  icons: {
    icon: "/favicon.ico",
    apple: "/images/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
