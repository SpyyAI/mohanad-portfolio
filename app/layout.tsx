import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mohanad-alziyadi.vercel.app"),
  title: "Mohanad Alziyadi — AI Engineer",
  description:
    "AI Engineer specializing in computer vision, deep learning, and real-time ML systems. Building end-to-end pipelines in Python, PyTorch, and C++.",
  keywords: [
    "AI Engineer",
    "Machine Learning",
    "Computer Vision",
    "Deep Learning",
    "PyTorch",
    "YOLO",
    "Mohanad Alziyadi",
  ],
  authors: [{ name: "Mohanad Naif Alziyadi" }],
  openGraph: {
    title: "Mohanad Alziyadi — AI Engineer",
    description:
      "Computer vision, deep learning, and real-time ML systems. Award-winning projects across defense, health-tech, and security.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} antialiased`}>
      <head>
        {/* Clash Display + Satoshi via Fontshare (not on Google Fonts) */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
