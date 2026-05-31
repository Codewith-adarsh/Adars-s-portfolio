import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adarsh Yadav — AI Engineer & Full Stack Developer",
  description:
    "Building intelligent AI-powered applications, scalable full-stack systems, and real-world automation solutions using LLMs, RAG, FastAPI, React, and modern cloud technologies.",
  keywords: [
    "AI Engineer",
    "Full Stack Developer",
    "Generative AI",
    "LLM",
    "RAG",
    "FastAPI",
    "React",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Adarsh Yadav" }],
  openGraph: {
    title: "Adarsh Yadav — AI Engineer & Full Stack Developer",
    description:
      "Building intelligent AI-powered applications, scalable full-stack systems, and real-world automation solutions.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adarsh Yadav — AI Engineer & Full Stack Developer",
    description:
      "Building intelligent AI-powered applications, scalable full-stack systems, and real-world automation solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body
        className="min-h-screen bg-[#050510] text-slate-100"
        style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
      >
        <div className="noise" />
        {children}
      </body>
    </html>
  );
}
