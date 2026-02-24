import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { MobileBottomNav } from "@/components/site/MobileBottomNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import LoginDrawer from "@/components/login/LoginDrawer";

export const metadata: Metadata = {
  title: "آرشیو هنرمندان سینما",
  description: "آرشیو هنرمندان حوزه سینما (نسخه توسعه با داده‌های ساختگی)",
};

const meemFont = localFont({
  variable: "--font-meem",
  display: "swap",
  src: [
    {
      path: "../public/assets/fonts/Meem-UltraLight.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-ExtraLight.ttf",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-DemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-UltraBold.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/assets/fonts/Meem-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${meemFont.variable} font-sans min-h-dvh bg-zinc-950 text-zinc-100 antialiased`}
      >
        <div className="flex min-h-dvh flex-col">
          <SiteHeader />
          <main className="flex-1 overflow-hidden mt-10 pb-24 lg:pb-0">{children}</main>
          <SiteFooter />
          <MobileBottomNav />
          <LoginDrawer />
        </div>
      </body>
    </html>
  );
}
