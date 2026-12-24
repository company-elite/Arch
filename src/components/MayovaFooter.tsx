"use client";

import Link from "next/link";
import { useState } from "react";

function Expandable({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mayova-expand">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{title}</span><b aria-hidden="true">{open ? "−" : "+"}</b>
      </button>
      <div className={open ? "open" : ""}>
        {children}
      </div>
    </div>
  );
}

export default function MayovaFooter() {
  return (
    <footer id="site-footer" className="mayova-footer">
      <div className="mayova-footer-content">
        <div className="mayova-footer-info">
          <p className="studio-eyebrow">AL RIFAEE · العمارة والفن</p>
          <h2>نُبني المكان<br />بهوية الإنسان.</h2>
          <div className="mayova-expands">
            <Expandable title="البريد الإلكتروني"><a href="mailto:hello@alrifaee.com">hello@alrifaee.com</a></Expandable>
            <Expandable title="الاستوديو"><p>AL RIFAEE</p><p>Architecture &amp; Art</p></Expandable>
            <Expandable title="روابط الموقع"><Link href="/about">عن الاستوديو</Link><Link href="/projects">المشاريع</Link><Link href="/news">الأخبار</Link></Expandable>
          </div>
        </div>
        <div className="mayova-footer-mark">
          <Link href="/#home" aria-label="العودة إلى بداية الصفحة"><b>AR</b><span>AL RIFAEE</span></Link>
        </div>
      </div>
      <div className="mayova-footer-bottom"><span>ART &amp; ARCHITECTURE</span><span>© 2026 AL RIFAEE</span></div>
    </footer>
  );
}
