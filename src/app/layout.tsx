import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vishal Venu Bangrae — Developer",
  description:
    "Personal portfolio of Vishal Venu Bangrae — software developer building clean, fast products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-[#09090b] text-[#fafafa] antialiased">
        {children}
      </body>
    </html>
  );
}
