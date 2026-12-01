import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Krrish Sehgal — KrrishOS",
  description:
    "Krrish Sehgal is a software engineer (AI) — founding engineer at ElipAI (YC W25), Google Summer of Code & Summer of Bitcoin contributor. Boot KrrishOS to explore his work.",
  openGraph: {
    title: "Krrish Sehgal — KrrishOS",
    description:
      "Boot KrrishOS — the personal operating system of Krrish Sehgal, founding engineer at ElipAI (YC W25) and Bitcoin open-source contributor.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf4e3" },
    { media: "(prefers-color-scheme: dark)", color: "#1d1728" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full overflow-hidden">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
