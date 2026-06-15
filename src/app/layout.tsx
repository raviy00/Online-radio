import type { Metadata } from "next";
import "@fontsource/vt323";
import "@fontsource/fira-code";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "RadioFlow - The Future of Internet Radio",
  description: "Create a modern online radio station platform featuring live streaming radio, animated premium UI, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-jules-bg text-jules-text antialiased font-mono">
        <Navbar />
        <main className="min-h-screen pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}
