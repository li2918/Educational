import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "进两步教育 · 业务管理系统 | TwoMoreSteps Academy",
  description:
    "教育业务全流程管理系统原型：获客、转化、服务、续费/结课。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full">
        <LanguageProvider>
          <AppShell>{children}</AppShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
