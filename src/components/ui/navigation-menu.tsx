"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "الرئيسية", href: "/#home" },
  { name: "من نحن", href: "/#about" },
  { name: "الأعمال", href: "/#projects" },
  { name: "الخدمات", href: "/#services" },
  { name: "فلسفتنا", href: "/#principles" },
  { name: "التواصل", href: "/#contact" },
];

const enNavItems = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Projects", href: "/#projects" },
  { name: "Services", href: "/#services" },
  { name: "Philosophy", href: "/#principles" },
  { name: "Contact", href: "/#contact" },
];

const EXPAND_SCROLL_THRESHOLD = 80;

const containerVariants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      y: { type: "spring" as const, damping: 18, stiffness: 250 },
      opacity: { duration: 0.3 },
      type: "spring" as const,
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3.5rem",
    transition: {
      type: "spring" as const,
      damping: 20,
      stiffness: 300,
      when: "afterChildren",
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const logoVariants = {
  expanded: { opacity: 1, x: 0, rotate: 0, transition: { type: "spring" as const, damping: 15 } },
  collapsed: { opacity: 0, x: -25, rotate: -180, transition: { duration: 0.3 } },
};

const itemVariants = {
  expanded: { opacity: 1, x: 0, scale: 1, transition: { type: "spring" as const, damping: 15 } },
  collapsed: { opacity: 0, x: -20, scale: 0.95, transition: { duration: 0.2 } },
};

const collapsedIconVariants = {
  expanded: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  collapsed: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, damping: 15, stiffness: 300, delay: 0.15 },
  },
};

export function AnimatedNavFramer() {
  const [isExpanded, setExpanded] = React.useState(true);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const [language, setLanguage] = React.useState<"ar" | "en">("ar");
  const pathname = usePathname();
  const [activeHash, setActiveHash] = React.useState("#home");
  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const scrollPositionOnCollapse = React.useRef(0);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateMobileState = () => {
      setIsMobile(mediaQuery.matches);
      if (mediaQuery.matches) setExpanded(true);
    };

    updateMobileState();
    mediaQuery.addEventListener("change", updateMobileState);
    return () => mediaQuery.removeEventListener("change", updateMobileState);
  }, []);

  React.useEffect(() => {
    const savedLanguage = window.localStorage.getItem("site-language");
    if (savedLanguage !== "en") return;
    const frameId = window.requestAnimationFrame(() => setLanguage("en"));
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  React.useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash || "#home");
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);

  React.useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  const toggleLanguage = () => {
    const nextLanguage = language === "ar" ? "en" : "ar";
    setLanguage(nextLanguage);
    window.localStorage.setItem("site-language", nextLanguage);
    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextLanguage === "ar" ? "rtl" : "ltr";
    window.dispatchEvent(new CustomEvent("site-language-change", { detail: { language: nextLanguage } }));
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (isMobile) return;

    const previous = lastScrollY.current;
    if (isExpanded && latest > previous && latest > 150) {
      setExpanded(false);
      scrollPositionOnCollapse.current = latest;
    } else if (
      !isExpanded &&
      latest < previous &&
      scrollPositionOnCollapse.current - latest > EXPAND_SCROLL_THRESHOLD
    ) {
      setExpanded(true);
    }
    lastScrollY.current = latest;
  });

  const handleNavClick = () => {
    if (isMobile) return;
    if (!isExpanded) setExpanded(true);
  };

  const isActiveItem = (href: string) => {
    if (href === "/#home") return pathname === "/" && (activeHash === "" || activeHash === "#home");
    if (href.startsWith("/#")) return pathname === "/" && activeHash === href.slice(1);
    return pathname === href;
  };

  const localizedNavItems = language === "ar" ? navItems : enNavItems;

  return (
    <>
      <header className="fixed top-5 left-1/2 z-[70] w-[min(calc(100%-32px),1060px)] -translate-x-1/2" dir="rtl">
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={isMobile || isExpanded ? "expanded" : "collapsed"}
          variants={containerVariants}
          whileHover={!isMobile && !isExpanded ? { scale: 1.06 } : {}}
          whileTap={!isMobile && !isExpanded ? { scale: 0.96 } : {}}
          onClick={handleNavClick}
          aria-label="التنقل الرئيسي"
          className={cn(
            "mx-auto flex h-14 items-center overflow-hidden rounded-full border border-[#b28a45]/55 bg-[#f3efe6]/90 shadow-[0_10px_35px_rgba(36,32,24,.16)] backdrop-blur-md",
            !isMobile && !isExpanded && "cursor-pointer justify-center",
          )}
        >
          <motion.div variants={logoVariants} className="flex shrink-0 items-center gap-2 pr-4 pl-3">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-[#2b2924] font-serif text-[11px]">AR</span>
            <span className="hidden font-semibold tracking-[.12em] text-[#2b2924] sm:block">AL RIFAEE</span>
          </motion.div>

          <motion.div
            className={cn(
              "hidden flex-1 items-center justify-center gap-1 md:flex lg:gap-3",
              !isExpanded && "pointer-events-none",
            )}
          >
            {localizedNavItems.map((item) => (
              <motion.div key={item.name} variants={itemVariants}>
                <Link
                  href={item.href}
                  onClick={(event) => event.stopPropagation()}
                  className={cn(
                    "relative inline-flex min-h-11 items-center rounded-full px-3 text-[14px] font-medium text-[#5f5a50] transition-colors",
                    "before:absolute before:-top-1 before:left-1/2 before:h-1 before:w-[calc(100%-12px)] before:-translate-x-1/2 before:rounded-full before:bg-transparent before:content-['']",
                    "hover:text-[#b28a45]",
                    isActiveItem(item.href)
                      ? "border border-[#b28a45]/45 bg-white/20 text-[#2b2924] before:bg-[#b28a45]"
                      : "border border-transparent",
                  )}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={logoVariants} className="mr-auto hidden shrink-0 pl-4 md:block">
            <Link
              href="/projects"
              className={cn(
                "relative inline-flex min-h-11 items-center rounded-full px-3 text-[13px] font-semibold text-[#2b2924]",
                "before:absolute before:-top-1 before:left-1/2 before:h-1 before:w-[calc(100%-12px)] before:-translate-x-1/2 before:rounded-full before:bg-transparent before:content-['']",
                "hover:text-[#b28a45]",
                pathname === "/projects"
                  ? "border border-[#b28a45]/45 bg-white/20 before:bg-[#b28a45]"
                  : "border border-transparent",
              )}
            >
              {language === "ar" ? "جميع المشاريع" : "All Projects"} ↗
            </Link>
          </motion.div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              toggleLanguage();
            }}
            className="mx-2 hidden h-9 shrink-0 items-center gap-1 rounded-full border border-[#b28a45]/45 bg-white/20 px-2 text-[11px] font-semibold text-[#2b2924] md:flex"
            aria-label={language === "ar" ? "Switch to English" : "التبديل إلى العربية"}
          >
            <span className="text-[#b28a45]">{language === "ar" ? "EN" : "AR"}</span>
          </button>

          <motion.div
            className="flex min-w-0 flex-1 items-center justify-center gap-0.5 px-1 md:hidden"
            aria-label="الصفحات الرئيسية"
          >
            {[localizedNavItems[0], localizedNavItems[5]].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-1 text-[11px] font-medium text-[#5f5a50] transition-colors sm:px-2 sm:text-[13px]",
                  "before:absolute before:-top-1 before:left-1/2 before:h-1 before:w-[calc(100%-8px)] before:-translate-x-1/2 before:rounded-full before:bg-transparent before:content-['']",
                  "hover:text-[#b28a45]",
                  isActiveItem(item.href)
                    ? "border border-[#b28a45]/45 bg-white/20 text-[#2b2924] before:bg-[#b28a45]"
                    : "border border-transparent",
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/projects"
              className={cn(
                "relative inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-1 text-[11px] font-medium text-[#5f5a50] transition-colors sm:px-2 sm:text-[13px]",
                "before:absolute before:-top-1 before:left-1/2 before:h-1 before:w-[calc(100%-8px)] before:-translate-x-1/2 before:rounded-full before:bg-transparent before:content-['']",
                "hover:text-[#b28a45]",
                pathname === "/projects"
                  ? "border border-[#b28a45]/45 bg-white/20 text-[#2b2924] before:bg-[#b28a45]"
                  : "border border-transparent",
              )}
            >
              {language === "ar" ? "جميع المشاريع" : "All Projects"}
            </Link>
          </motion.div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              toggleLanguage();
            }}
            className="ml-1 flex h-9 shrink-0 items-center gap-1 rounded-full border border-[#b28a45]/45 bg-white/20 px-2 text-[10px] font-semibold text-[#2b2924] md:hidden"
            aria-label={language === "ar" ? "Switch to English" : "التبديل إلى العربية"}
          >
            <span className="text-[#b28a45]">{language === "ar" ? "EN" : "AR"}</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-navigation"
            onClick={(event) => {
              event.stopPropagation();
              setExpanded(true);
              setMobileOpen((open) => !open);
            }}
            className="mr-auto flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.div variants={collapsedIconVariants} animate={isExpanded ? "expanded" : "collapsed"}>
              <Navigation className="h-5 w-5 text-[#2b2924]" />
            </motion.div>
          </div>
        </motion.nav>

        {mobileOpen && (
          <motion.nav
            id="mobile-primary-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 grid gap-1 rounded-3xl border border-black/10 bg-[#f3efe6]/95 p-3 shadow-xl backdrop-blur-md md:hidden"
            aria-label="التنقل على الشاشات الصغيرة"
          >
            {localizedNavItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "relative rounded-2xl px-4 py-3 text-sm font-medium text-[#2b2924] hover:bg-black/5",
                  "before:absolute before:right-3 before:left-3 before:top-0 before:h-1 before:rounded-full before:bg-transparent before:content-['']",
                  isActiveItem(item.href) && "border border-[#b28a45]/45 bg-white/40 before:bg-[#b28a45]",
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "relative rounded-2xl px-4 py-3 text-sm font-medium text-[#2b2924] hover:bg-black/5",
                "before:absolute before:right-3 before:left-3 before:top-0 before:h-1 before:rounded-full before:bg-transparent before:content-['']",
                pathname === "/about" && "border border-[#b28a45]/45 bg-white/40 before:bg-[#b28a45]",
              )}
            >
              {language === "ar" ? "عن الاستوديو" : "About the Studio"}
            </Link>
            <Link
              href="/news"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "relative rounded-2xl px-4 py-3 text-sm font-medium text-[#2b2924] hover:bg-black/5",
                "before:absolute before:right-3 before:left-3 before:top-0 before:h-1 before:rounded-full before:bg-transparent before:content-['']",
                pathname === "/news" && "border border-[#b28a45]/45 bg-white/40 before:bg-[#b28a45]",
              )}
            >
              {language === "ar" ? "الأخبار" : "News"}
            </Link>
          </motion.nav>
        )}
      </header>
    </>
  );
}
