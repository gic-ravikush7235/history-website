import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { ScrollProgress } from "@/components/effects/ScrollProgress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AUREUM | Luxury Digital Experience",
  description:
    "Where vision meets excellence. Crafting premium digital experiences with unparalleled sophistication and artistry.",
  keywords: [
    "AUREUM",
    "Luxury",
    "Digital",
    "Premium",
    "Design",
    "Brand Strategy",
  ],
  authors: [{ name: "AUREUM" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "AUREUM | Luxury Digital Experience",
    description: "Where vision meets excellence. Crafting premium digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground overflow-x-hidden`}
      >
        <SmoothScrollProvider>
          <ScrollProgress />
          <CursorGlow />
          {children}
        </SmoothScrollProvider>
        <Toaster />
      </body>
    </html>
  );
}
