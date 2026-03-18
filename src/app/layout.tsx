import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const dmSans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Enhanced Fulfillment | Streamlined Logistics for Online Brands",
  description:
    "Enhanced Fulfillment delivers reliable warehousing, order processing, and shipping solutions for growing e-commerce businesses. Fast, accurate, built for scale.",
  robots: { index: false, follow: false },
  metadataBase: new URL("https://enhancedfulfillment.com"),
  openGraph: {
    title: "Enhanced Fulfillment | Streamlined Logistics for Online Brands",
    description:
      "Reliable warehousing, order processing, and shipping for e-commerce brands that move fast.",
    url: "https://enhancedfulfillment.com",
    siteName: "Enhanced Fulfillment",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} antialiased`}>
        <SmoothScroll />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
