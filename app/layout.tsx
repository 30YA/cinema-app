import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

const vazirmatn = Vazirmatn({
  variable: "--font-sans",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "آرشیو هنرمندان سینما",
  description: "آرشیو هنرمندان حوزه سینما (نسخه توسعه با داده‌های ساختگی)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${vazirmatn.variable} min-h-dvh bg-zinc-950 text-zinc-100 antialiased`}
      >
        <div className="flex min-h-dvh flex-col overflow-x-hidden">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
