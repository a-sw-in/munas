import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portofolio - Munaz M K | Model & Visual Director",
  description: "Portofolio of Munaz M K, a model and visual director specializing in branding, cinematography, video editing, visual identity, and creative production. Explore distinctive visual narratives and fashion-oriented projects.",
  icons: {
    icon: "/assets/banner.jpeg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-[#0d0f12] text-white antialiased">
      <body className="min-h-full flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
