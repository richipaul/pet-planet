import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "PawPlanet — AI-Powered Pet Care Store",
    template: "%s | PawPlanet",
  },
  description:
    "Your one-stop destination for premium pet care. AI-powered recommendations, expert grooming, vet services, and 1200+ premium products for dogs, cats, birds, and more.",
  keywords: [
    "pet store",
    "pet food",
    "dog food",
    "cat food",
    "pet grooming",
    "vet care",
    "pet accessories",
    "AI pet recommendations",
  ],
  openGraph: {
    title: "PawPlanet — AI-Powered Pet Care Store",
    description:
      "Premium pet care with AI-powered recommendations. 50K+ happy pets served.",
    type: "website",
    locale: "en_US",
    siteName: "PawPlanet",
  },
  twitter: {
    card: "summary_large_image",
    title: "PawPlanet — AI-Powered Pet Care Store",
    description:
      "Premium pet care with AI-powered recommendations. 50K+ happy pets served.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#F97316" />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
