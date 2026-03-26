// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import SiteLoader from "./components/SiteLoader";
import CursorGlow from "./components/CursorGlow";

export const metadata: Metadata = {
  title: "TOCHIN Portfolio",
  description: "Independent 3D visual portfolio by Tochin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="bg-black text-white antialiased">
        <SiteLoader />
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}