// Import global styles and fonts
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import "@/styles/globals.css";

import type { Metadata } from "next";

import { ThemeProvider } from "next-themes";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", "font-sans", inter.variable)}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <main className="flex items-center justify-center h-dvh">
            <section className="flex items-center gap-6 h-24">
              <div className="text-center space-y-4 text-5xl font-semibold">
                404
              </div>
              <Separator
                orientation="vertical"
                className="data-[orientation=vertical]:w-0.5"
              />
              <div className="space-y-4 text-2xl">
                <p>This page could not be found.</p>
              </div>
            </section>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
