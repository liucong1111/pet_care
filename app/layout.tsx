import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "毛茸光年 Pet Spa",
  description: "毛茸光年是一家专注宠物洗护、美容、SPA 与皮毛健康护理的精品门店。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
