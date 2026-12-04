import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Doğanay Balaban — AI Engineer",
  description:
    "Türk Telekom'da RAG pipeline'ları, AI agent'lar ve MCP entegrasyonlarıyla üretim seviyesinde LLM uygulamaları geliştiren AI Engineer.",
  keywords:
    "ai engineer, llm, rag, ai agents, mcp, langgraph, python, fastapi, next.js, typescript",
  authors: [{ name: "Doğanay Balaban" }],
  creator: "Doğanay Balaban",
  openGraph: {
    title: "Doğanay Balaban — AI Engineer",
    description:
      "AI Engineer at Türk Telekom. LLM, RAG, AI agents, MCP, Python, FastAPI.",
    url: "https://doganaybalaban.com",
    siteName: "Doğanay Balaban Portfolio",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Doğanay Balaban — AI Engineer",
    description: "AI Engineer at Türk Telekom. LLM, RAG, AI agents, MCP, Python, FastAPI.",
    creator: "@doganaybalaban",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${dmSans.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
