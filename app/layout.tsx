import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Providers from "./providers";
import Header from "@/components/basics/Header";
import Nav from "@/components/basics/Nav";
import Footer from "@/components/basics/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mi tienda next",
  description: "Mock de e-commerce creado con Next.js, TypeScript y Zustand",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-gray-50 text-gray-900`}
      >
        <Providers>
          <Header />
          <Nav />

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
            {children}
          </main>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
