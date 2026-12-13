import type { Metadata, Viewport } from "next";
import "@fontsource/prompt/300.css";
import "@fontsource/prompt/400.css";
import "@fontsource/prompt/500.css";
import "@fontsource/prompt/600.css";
import "@fontsource/prompt/700.css";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BackToTop } from "@/components/layout/BackToTop";
import { PageLoader } from "@/components/layout/PageLoader";

export const metadata: Metadata = {
  title: {
    default: "Requirements Interview | ระบบบันทึกการสังเกตการสอน",
    template: "%s | Requirements Interview",
  },
  description:
    "นำเสนอผลการสัมภาษณ์เก็บรวบรวมความต้องการ ระบบบันทึกการสังเกตการสอน (Teaching Observation Management System) ภาควิชาคอมพิวเตอร์ศึกษา",
};

export const viewport: Viewport = {
  themeColor: "#12203d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2"
        >
          ข้ามไปยังเนื้อหา
        </a>
        <PageLoader />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
