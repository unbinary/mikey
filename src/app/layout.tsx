import type { Metadata } from "next";
import { Playfair_Display, Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "McLaughlin Pub | Irish Pub in Port Credit",
  description:
    "Traditional Irish pub in Port Credit, Mississauga. Serving authentic Irish fare, creamy pints, live music, and good craic. Located at 136 Lakeshore Rd E.",
  keywords: [
    "Irish pub",
    "Port Credit",
    "Mississauga",
    "McLaughlin",
    "Guinness",
    "live music",
    "Irish food",
    "pub food",
  ],
  openGraph: {
    title: "McLaughlin Pub | Irish Pub in Port Credit",
    description:
      "Traditional Irish pub in Port Credit serving authentic Irish fare and creamy pints.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${openSans.variable} antialiased font-sans`}
        style={{ fontFamily: "var(--font-open-sans), sans-serif" }}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
