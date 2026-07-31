import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "StreamBridge — Play Any Video From Any Link",
  description:
    "StreamBridge is a modern video streaming platform. Paste any video URL — MP4, M3U8, HLS, DASH, MPD, or iframe — and start watching instantly.",
  keywords: [
    "video player",
    "HLS stream",
    "DASH player",
    "M3U8 player",
    "MP4 player",
    "stream video",
    "online video player",
  ],
  authors: [{ name: "StreamBridge" }],
  openGraph: {
    title: "StreamBridge — Play Any Video From Any Link",
    description: "Paste any video URL and start streaming instantly.",
    type: "website",
    siteName: "StreamBridge",
  },
  twitter: {
    card: "summary_large_image",
    title: "StreamBridge — Play Any Video From Any Link",
    description: "Paste any video URL and start streaming instantly.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a14" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", inter.variable)}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className={cn("font-sans min-h-screen overflow-x-hidden")}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
