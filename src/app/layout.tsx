import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "Joel Porcaro | Portfolio",
  description: "Photography, Coffee Visualizations, and Automation Projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <header className="w-full border-b border-gray-200 dark:border-gray-800 p-4">
          <nav className="container mx-auto flex items-center justify-between">
            <Link href="/" className="text-xl font-bold tracking-tighter">
              Joel Porcaro
            </Link>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/photography" className="hover:text-blue-500 transition-colors">Photography</Link>
              <Link href="/coffee" className="hover:text-amber-600 transition-colors">Coffee Data</Link>
              <Link href="/automation" className="hover:text-emerald-500 transition-colors">Automation</Link>
            </div>
          </nav>
        </header>
        <main className="flex-grow">
          {children}
        </main>
        <footer className="border-t border-gray-200 dark:border-gray-800 p-6 mt-12 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Joel Porcaro. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
