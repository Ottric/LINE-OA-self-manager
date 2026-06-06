import { MainProvider } from "@/components/main-provider";
import { cn } from "@/lib/utils";
import "@/styles/globals.css";

import { Geist_Mono, Inter, Sarabun } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const sarabun = Sarabun({
  subsets: ["thai"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable,
        sarabun.variable
      )}
    >
      <body>
        <MainProvider>{children}</MainProvider>
      </body>
    </html>
  );
}
