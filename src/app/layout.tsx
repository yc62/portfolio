import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/ui/Header";
import { profile } from "@/content/profile";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-plex" });

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(productionHost ? `https://${productionHost}` : "http://localhost:3000"),
  title: profile.name,
  description: profile.role,
  openGraph: { title: profile.name, description: profile.role, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${plex.variable} antialiased`}>
      <body className="pt-16">
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-xs bg-ink px-5 py-3 text-paper focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
