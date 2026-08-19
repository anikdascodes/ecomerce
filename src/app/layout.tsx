import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { ToastProvider } from "@/context/ToastContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AURA ATELIER | SS26 Runway Collection & Quiet Luxury Fashion",
  description:
    "An architectural luxury fashion boutique showcasing double-faced virgin wool overcoats, pure mulberry silk slip dresses, and Japanese selvedge tailoring.",
  keywords: [
    "fashion ecommerce",
    "luxury tailoring",
    "quiet luxury",
    "atelier",
    "wool coats",
    "silk slip dress",
    "italian fashion",
  ],
  authors: [{ name: "AURA Atelier Design" }],
  openGraph: {
    title: "AURA ATELIER | SS26 Runway Collection",
    description: "Quiet luxury tailoring, cashmere knitwear, and runway lookbooks.",
    url: "https://aura-atelier.vercel.app",
    siteName: "AURA Atelier",
    images: [
      {
        url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "AURA Atelier Runway Collection",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 selection:bg-amber-400 selection:text-zinc-950">
        <ToastProvider>
          <StoreProvider>
            {children}
          </StoreProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
