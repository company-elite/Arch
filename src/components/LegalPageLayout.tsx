import type { ReactNode } from "react";
import Link from "next/link";
import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import MayovaFooter from "@/components/MayovaFooter";

type LegalPageLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export default function LegalPageLayout({ eyebrow, title, description, children }: LegalPageLayoutProps) {
  return (
    <main className="legal-page" lang="ar" dir="rtl">
      <AnimatedNavFramer />
      <header className="mayova-page-header legal-page-header">
        <p>{eyebrow}</p>
        <h1>{title}</h1>
        <p className="legal-page-description">{description}</p>
      </header>
      <div className="legal-document-wrap">
        <article className="legal-document">
          <div className="legal-document-meta">
            <span>AL RIFAEE · العمارة والفن</span>
            <Link href="/">العودة إلى الرئيسية <span aria-hidden="true">↗</span></Link>
          </div>
          {children}
          <p className="legal-draft-note">هذه الصفحة نص معلوماتي عام، وليست استشارة قانونية. يُنصح بمراجعة الصياغة قانونيًا قبل اعتمادها للنشر.</p>
        </article>
      </div>
      <MayovaFooter />
    </main>
  );
}
