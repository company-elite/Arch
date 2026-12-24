import type { Metadata } from "next";
import EngineeringBackground from "@/components/EngineeringBackground";
import "./globals.css";

export const metadata: Metadata = {
  title: "AL RIFAEE | العمارة والتصميم الداخلي",
  description: "استوديو AL RIFAEE للتصميم المعماري والداخلي والواجهات والتخطيط العمراني.",
  applicationName: "AL RIFAEE",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <EngineeringBackground />
        <div className="site-content">{children}</div>
      </body>
    </html>
  );
}
