import type { Metadata } from "next";
import { Noto_Kufi_Arabic } from "next/font/google";
import EngineeringBackground from "@/components/EngineeringBackground";
import SiteLanguageTranslator from "@/components/SiteLanguageTranslator";
import "./globals.css";

const notoKufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic", "latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AL RIFAEE | العمارة والتصميم الداخلي",
  description: "استوديو AL RIFAEE للتصميم المعماري والداخلي والواجهات والتخطيط العمراني.",
  applicationName: "AL RIFAEE",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={notoKufiArabic.variable}>
      <body>
        <EngineeringBackground />
        <SiteLanguageTranslator />
        <div className="site-content">{children}</div>
      </body>
    </html>
  );
}
