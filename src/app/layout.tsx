import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { ShaderStage } from "@/components/shader/ShaderStage";
import { ShaderStill } from "@/components/shader/ShaderStill";
import { Nav } from "@/components/ui/Nav";
import { profile } from "@/content/profile";
import "./globals.css";

const mona = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona",
});

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(productionHost ? `https://${productionHost}` : "http://localhost:3000"),
  title: profile.name,
  description: profile.role,
  openGraph: { title: profile.name, description: profile.role, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mona.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-bone px-5 py-3 text-obsidian focus:translate-y-0"
        >
          Skip to content
        </a>
        <ShaderStage>
          <ShaderStill />
        </ShaderStage>
        <Nav />
        {children}
      </body>
    </html>
  );
}
