import "./globals.css";
import type { Metadata } from "next";
import { Noto_Serif_Devanagari, Inter } from "next/font/google";

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "नेकी का प्रतिफल | किसान और कबूतर की कहानी",
  description:
    "एक प्रेरणादायक कहानी जिसमें किसान और कबूतर ने एक-दूसरे की मदद की—नेकी कभी बेकार नहीं जाती।"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" className={`${devanagari.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
