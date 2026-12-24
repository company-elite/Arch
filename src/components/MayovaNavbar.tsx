"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#home", label: "الرئيسية" },
  { href: "/#about", label: "من نحن" },
  { href: "/#projects", label: "الأعمال" },
  { href: "/#services", label: "الخدمات" },
  { href: "/#principles", label: "فلسفتنا" },
  { href: "/#contact", label: "التواصل" },
];

export default function MayovaNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let previousY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const movingDown = currentY > previousY;

      setHidden(movingDown && currentY > 120 && !menuOpen);
      previousY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  const toggleMenu = () => {
    setHidden(false);
    setMenuOpen((open) => !open);
  };

  return (
    <header
      className={`mayova-navbar ${menuOpen ? "menu-open" : ""} ${hidden ? "navbar-hidden" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <Link href="/#home" className="mayova-brand" aria-label="AL RIFAEE — الصفحة الرئيسية" onClick={closeMenu}>
        <span className="mayova-monogram" aria-hidden="true">AR</span>
        <span className="mayova-wordmark"><strong>AL RIFAEE</strong><small>ARCHITECTURE &amp; ART</small></span>
      </Link>

      <nav className="studio-desktop-nav" aria-label="التنقل الرئيسي">
        {links.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
      </nav>

      <Link className="mayova-search" href="/projects">جميع المشاريع <span aria-hidden="true">↗</span></Link>

      <button
        className="mayova-menu-button"
        type="button"
        aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={toggleMenu}
      >
        <span /><span />
      </button>

      <div id="mobile-navigation" className={`mayova-mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <nav aria-label="التنقل على الشاشات الصغيرة">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>{label}</Link>
          ))}
          <Link href="/about" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>عن الاستوديو</Link>
          <Link href="/news" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>الأخبار</Link>
        </nav>
      </div>
    </header>
  );
}
