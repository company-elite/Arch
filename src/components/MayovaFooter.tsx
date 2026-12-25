import Link from "next/link";

const siteLinks = [
  { href: "/about", label: "عن الاستوديو" },
  { href: "/projects", label: "المشاريع" },
  { href: "/news", label: "الأخبار" },
];

function SocialIcon({ name }: { name: "facebook" | "instagram" | "whatsapp" }) {
  if (name === "facebook") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
        <path d="M13.6 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4V13h2.8v8h3.4Z" fill="currentColor" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.7" cy="6.6" r="1.1" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <path d="M20 11.7a8 8 0 0 1-11.8 7l-4.1 1.1 1.1-4A8 8 0 1 1 20 11.7Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 8.2c.2 2.5 2.3 4.7 4.9 5.5l1.1-1.2 2 .9c-.2 1.1-.9 1.7-2 1.7-3.7-.1-7.9-4.1-8-7.7 0-1.1.7-1.8 1.8-2l.9 2L9 8.2Z" fill="currentColor" />
    </svg>
  );
}

export default function MayovaFooter() {
  return (
    <footer id="site-footer" className="mayova-footer" dir="rtl">
      <div className="mayova-footer-pattern" aria-hidden="true" />
      <div className="mayova-footer-content">
        <section className="mayova-footer-intro" aria-labelledby="footer-title">
          <div className="mayova-footer-kicker">
            <span className="mayova-footer-mark" aria-hidden="true">AR</span>
            <span>AL RIFAEE <i /> العمارة والفن</span>
          </div>
          <h2 id="footer-title">نُبني المكان<br />بهوية الإنسان.</h2>
          <p>مساحات مدروسة تجمع بين الإنسان والمكان.</p>
          <span className="mayova-footer-coordinate" aria-hidden="true">34° 48′ N&nbsp; / &nbsp;37° 10′ E</span>
        </section>

        <section className="mayova-footer-founder" aria-labelledby="footer-founder-title">
          <span className="mayova-footer-index" aria-hidden="true">01 / الاستوديو</span>
          <h3 id="footer-founder-title">المؤسس</h3>
          <p className="mayova-footer-founder-name">أحمد بن مصطفى رفاعي</p>
          <p>مهندس عمارة<br />خريج جامعة دمشق</p>
          <span className="mayova-footer-founder-rule" aria-hidden="true" />
        </section>

        <div className="mayova-footer-details">
          <nav className="mayova-footer-nav" aria-label="روابط الموقع">
            <h3>تصفّح الموقع</h3>
            {siteLinks.map(({ href, label }, index) => (
              <Link href={href} key={href}>
                <span aria-hidden="true">0{index + 1}</span>{label}
              </Link>
            ))}
          </nav>

          <section className="mayova-footer-contact" aria-labelledby="footer-contact-title">
            <h3 id="footer-contact-title">تواصل معنا</h3>
            <a className="mayova-footer-email" href="mailto:archahmadrefaee@gmail.com">archahmadrefaee@gmail.com</a>
            <div className="mayova-footer-social" aria-label="حسابات التواصل الاجتماعي">
              <a href="https://www.facebook.com/share/151UZLbPAEY/" target="_blank" rel="noopener noreferrer" aria-label="فيسبوك (يفتح في تبويب جديد)">
                <SocialIcon name="facebook" />
              </a>
              <a href="https://www.instagram.com/arch_ahmad1?utm_source=qr&fqnt=MTRjbXVkazc0bmxmMg==" target="_blank" rel="noopener noreferrer" aria-label="إنستغرام (يفتح في تبويب جديد)">
                <SocialIcon name="instagram" />
              </a>
              <a href="https://wa.me/963945154988" target="_blank" rel="noopener noreferrer" aria-label="محادثة واتساب مباشرة (يفتح في تبويب جديد)">
                <SocialIcon name="whatsapp" />
              </a>
            </div>
          </section>
        </div>
      </div>

      <div className="mayova-footer-bottom">
        <span>© 2026 AL RIFAEE · جميع الحقوق محفوظة</span>
        <nav aria-label="السياسات القانونية">
          <Link href="/privacy">سياسة الخصوصية</Link>
          <Link href="/terms">الشروط والأحكام</Link>
        </nav>
        <span className="mayova-footer-developer">تطوير بواسطة <span>Company Elite</span></span>
        <span className="mayova-footer-bottom-label">ART &amp; ARCHITECTURE</span>
      </div>
    </footer>
  );
}
