import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import ClientProviders from "@/components/providers/ClientProviders";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import CommandPalette from "@/components/ui/CommandPalette";
import CartDrawer from "@/components/navigation/CartDrawer";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "KKIT | Enterprise Tech & Training Platform",
    template: "%s | KKIT",
  },
  description: "Accelerate your career and business with enterprise-grade tech training, professional development courses, and development services.",
  keywords: ["tech services", "software development", "programming courses", "enterprise tech", "consulting", "bootcamps"],
  authors: [{ name: "KKIT Team" }],
  metadataBase: new URL("https://kkit.com"),
  openGraph: {
    title: "KKIT | Enterprise Tech & Training Platform",
    description: "Accelerate your career and business with enterprise-grade tech training and software services.",
    url: "https://kkit.com",
    siteName: "KKIT",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KKIT | Enterprise Tech & Training Platform",
    description: "Accelerate your career and business with enterprise-grade tech training and software services.",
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
      className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground font-sans antialiased selection:bg-accent selection:text-white flex flex-col">
        <ClientProviders>
          <SmoothScroll>
            <div className="flex flex-col min-h-screen bg-grid">
              <Navbar />
              <main className="flex-grow">
                {children}
              </main>
              <Footer />
              <CommandPalette />
              <CartDrawer />
            </div>
          </SmoothScroll>
        </ClientProviders>
      </body>
    </html>
  );
}
