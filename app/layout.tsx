import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { AppProvider } from "@/lib/context";
import { Navigation, Sidebar } from "@/components/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GainsTrack",
  description: "High-performance Fitness & Activity Tracker",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen text-foreground bg-background selection:bg-accent/30 selection:text-accent`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <AppProvider>
            <div className="flex flex-col md:flex-row min-h-screen">
              <Sidebar />
              <main className="flex-1 w-full max-w-7xl mx-auto p-4 pb-24 md:pl-[272px] md:pr-8 md:py-10 transition-all duration-300">
                {children}
              </main>
              <Navigation />
            </div>
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
