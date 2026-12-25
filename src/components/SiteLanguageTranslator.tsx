"use client";

import { useEffect } from "react";

const translations: Record<string, string> = {
  "الصفحة الرئيسية": "Home",
  "الرئيسية": "Home",
  "من نحن": "About",
  "الأعمال": "Projects",
  "الخدمات": "Services",
  "فلسفتنا": "Philosophy",
  "التواصل": "Contact",
  "جميع المشاريع": "All Projects",
  "الاستوديو": "Studio",
  "الأخبار": "News",
  "المجلة": "Journal",
  "المشاريع": "Projects",
  "الفريق المؤسس": "Founding Team",
  "المؤسس": "Founder",
  "الفلسفة": "Philosophy",
  "قصتنا": "Our Story",
  "المعلومات والخصوصية": "Information & Privacy",
  "الاستخدام والحقوق": "Use & Rights",
  "سياسة الخصوصية": "Privacy Policy",
  "الشروط والأحكام": "Terms & Conditions",
  "تصفّح الموقع": "Explore the Site",
  "تواصل معنا": "Contact Us",
  "حسابات التواصل الاجتماعي": "Social Media",
  "السياسات القانونية": "Legal Policies",
  "جميع الحقوق محفوظة": "All rights reserved",
  "العودة إلى الرئيسية": "Back to Home",
  "الكل": "All",
  "معماري": "Architecture",
  "داخلي": "Interior",
  "واجهات": "Facades",
  "خارجي": "Exterior",
  "عمراني": "Urban",
  "الأحداث": "Events",
  "تحديثات المشروع": "Project Updates",
  "مختارات الأعمال": "Selected Projects",
  "الأخبار والأحداث": "News & Events",
  "نبذة عن AL RIFAEE": "About AL RIFAEE",
  "كل مساحة تحمل قصة تنتظر أن تُروى.": "Every space holds a story waiting to be told.",
  "نصنع مساحات عصرية بتصميم خالد.": "We create timeless contemporary spaces.",
  "معرض الأعمال": "Project Gallery",
  "مختارات من مشاريعنا": "Selected Projects",
  "عرض جميع المشاريع": "View All Projects",
  "حلول متكاملة مصممة بعناية.": "Integrated solutions thoughtfully designed.",
  "خدماتنا": "Our Services",
  "تصميم ينطلق من المكان والإنسان.": "Design inspired by place and people.",
  "لنصنع مساحة ذات معنى.": "Let us create a meaningful space.",
  "اكتشفوا الاستوديو": "Discover the Studio",
  "شاهد الأعمال": "View Projects",
  "استوديو العمارة والتصميم": "Architecture & Interior Design Studio",
  "تصاميم داخلية ومعمارية بتفاصيل خالدة": "Interior and architectural designs with timeless details",
  "مساحات مدروسة تجمع بين الإنسان والمكان.": "Considered spaces that bring people and place together.",
  "نُبني المكان": "We build place",
  "بهوية الإنسان.": "with human identity.",
  "مهندس عمارة": "Architect",
  "خريج جامعة دمشق": "Graduate of Damascus University",
  "عن الاستوديو": "About the Studio",
  "إحساس المكان": "Sense of Place",
  "تكوين الضوء": "Composition of Light",
  "الواجهة الهادئة": "Quiet Facade",
  "نسب الحضور": "Proportions of Presence",
  "سكن الهدوء": "Residence of Calm",
  "المشهد الحضري": "Urban Scene",
  "إطلاق أعمال جديدة": "Launching New Work",
  "تصميم داخلي مستلهم من المكان": "Interior Design Inspired by Place",
  "منشور جديد من الاستوديو": "A New Studio Post",
  "تصفية المشاريع حسب التصنيف": "Filter Projects by Category",
  "تصفية الأخبار حسب التصنيف": "Filter News by Category",
  "آخر تحديث": "Last updated",
  "من نحن؟": "Who are we?",
  "المعلومات التي تقدمها لنا": "Information You Provide",
  "تفضيل اللغة والتخزين المحلي": "Language Preference & Local Storage",
  "الخدمات والروابط الخارجية": "Services & External Links",
  "اختياراتك وتحديثات السياسة": "Your Choices & Policy Updates",
  "استخدام الموقع": "Using the Site",
  "المحتوى والملكية الفكرية": "Content & Intellectual Property",
  "المعلومات وتوافر الموقع": "Information & Website Availability",
  "روابط خارجية": "External Links",
  "التعديلات والتواصل": "Updates & Contact",
  "القانون المرجعي": "Applicable Law",
};

const wordTranslations: Record<string, string> = {
  "الرئيسية": "Home",
  "التواصل": "Contact",
  "المحتوى": "Content",
  "الخصوصية": "Privacy",
  "المعلومات": "Information",
  "اللغة": "Language",
  "الموقع": "Website",
  "الصفحة": "Page",
  "المشاريع": "Projects",
  "مشروع": "Project",
  "الأخبار": "News",
  "الفريق": "Team",
  "مهندس": "Engineer",
  "عمارة": "Architecture",
  "معماري": "Architectural",
  "تصميم": "Design",
  "داخلي": "Interior",
  "داخليا": "Interior",
  "داخليًا": "Interior",
  "واجهات": "Facades",
  "الواجهات": "Facades",
  "التخطيط": "Planning",
  "المدينة": "City",
  "عمراني": "Urban",
  "الاستوديو": "Studio",
  "الاستوديو؟": "Studio?",
  "الفلسفة": "Philosophy",
  "الفضاء": "Space",
  "المكان": "Place",
  "المكان.": "Place.",
  "الإنسان": "People",
  "كل": "Every",
  "مساحة": "space",
  "مساحات": "spaces",
  "تحمل": "holds",
  "تنتظر": "waiting",
  "أن": "to",
  "تُروى": "be told",
  "نصنع": "We create",
  "عصرية": "contemporary",
  "بتصميم": "with",
  "خالد": "timeless",
  "خالد.": "timeless.",
  "نُبني": "We build",
  "بهوية": "with the identity of",
  "الحقوق": "Rights",
  "محفوظة": "reserved",
  "سياسة": "Policy",
  "الشروط": "Terms",
  "الأحكام": "Conditions",
  "المجلة": "Journal",
  "الأحداث": "Events",
  "الكل": "All",
  "والأحكام": "& Conditions",
  "والخصوصية": "& Privacy",
  "للخدمة": "for the service",
  "ويتحكم": "and it is controlled",
};

const orderedPhrases = Object.entries(translations).sort((a, b) => b[0].length - a[0].length);

function translateText(value: string): string {
  let result = value;
  for (const [arabic, english] of orderedPhrases) {
    result = result.split(arabic).join(english);
  }
  result = result.replace(/[\u0600-\u06FF\u0750-\u077F]+/g, (word) => {
    if (wordTranslations[word]) return wordTranslations[word];
    const letters: Record<string, string> = {
      ا: "a", ب: "b", ت: "t", ث: "th", ج: "j", ح: "h", خ: "kh", د: "d",
      ذ: "dh", ر: "r", ز: "z", س: "s", ش: "sh", ص: "s", ض: "d", ط: "t",
      ظ: "z", ع: "a", غ: "gh", ف: "f", ق: "q", ك: "k", ل: "l", م: "m",
      ن: "n", ه: "h", و: "w", ي: "y", ة: "ah", ء: "a", ى: "a", ئ: "y",
      ؤ: "w", إ: "i", أ: "a", آ: "a",
    };
    return Array.from(word).map((letter) => letters[letter] ?? "").join("");
  });
  return result.replace(/\s{2,}/g, " ").trim();
}

export default function SiteLanguageTranslator() {
  useEffect(() => {
    const originalText = new WeakMap<Text, string>();
    const originalAttributes = new WeakMap<HTMLElement, Map<string, string>>();
    const originalDocumentTitle = document.title;
    let applying = false;

    const applyLanguage = (language: "ar" | "en") => {
      applying = true;
      document.documentElement.lang = language;
      document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      let node = walker.nextNode();
      while (node) {
        textNodes.push(node as Text);
        node = walker.nextNode();
      }

      for (const textNode of textNodes) {
        if (!originalText.has(textNode)) originalText.set(textNode, textNode.data);
        const original = originalText.get(textNode) ?? textNode.data;
        textNode.data = language === "en" ? translateText(original) : original;
      }

      document.querySelectorAll<HTMLElement>("[alt],[aria-label],[title]").forEach((element) => {
        let attrs = originalAttributes.get(element);
        if (!attrs) {
          attrs = new Map();
          originalAttributes.set(element, attrs);
        }
        for (const attributeName of ["alt", "aria-label", "title"]) {
          if (!element.hasAttribute(attributeName)) continue;
          if (!attrs.has(attributeName)) attrs.set(attributeName, element.getAttribute(attributeName) ?? "");
          const original = attrs.get(attributeName) ?? "";
          if (language === "en") element.setAttribute(attributeName, translateText(original));
          else element.setAttribute(attributeName, original);
        }
      });

      if (language === "en") document.title = translateText(originalDocumentTitle);
      else document.title = originalDocumentTitle;
      applying = false;
    };

    const savedLanguage = window.localStorage.getItem("site-language");
    applyLanguage(savedLanguage === "en" ? "en" : "ar");

    const onLanguageChange = (event: Event) => {
      const language = (event as CustomEvent<{ language: "ar" | "en" }>).detail?.language;
      if (language) applyLanguage(language);
    };
    window.addEventListener("site-language-change", onLanguageChange);

    const observer = new MutationObserver((mutations) => {
      if (applying || window.localStorage.getItem("site-language") !== "en") return;
      for (const mutation of mutations) {
        if (mutation.type === "characterData" && mutation.target instanceof Text) {
          const textNode = mutation.target;
          if (!originalText.has(textNode)) originalText.set(textNode, textNode.data);
          const original = originalText.get(textNode) ?? textNode.data;
          applying = true;
          textNode.data = translateText(original);
          applying = false;
        }
        mutation.addedNodes.forEach((addedNode) => {
          if (!(addedNode instanceof HTMLElement) && !(addedNode instanceof Text)) return;
          const root = addedNode instanceof Text ? addedNode.parentElement : addedNode;
          if (!root) return;
          const textNodes: Text[] = [];
          if (addedNode instanceof Text) textNodes.push(addedNode);
          else {
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            let node = walker.nextNode();
            while (node) {
              textNodes.push(node as Text);
              node = walker.nextNode();
            }
          }
          applying = true;
          for (const textNode of textNodes) {
            if (!originalText.has(textNode)) originalText.set(textNode, textNode.data);
            const original = originalText.get(textNode) ?? textNode.data;
            textNode.data = translateText(original);
          }
          applying = false;
        });
      }
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("site-language-change", onLanguageChange);
    };
  }, []);

  return null;
}
