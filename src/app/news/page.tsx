"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import MayovaFooter from "@/components/MayovaFooter";

type NewsItem = {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
};

const news: NewsItem[] = [
  { id: "01", title: "إطلاق أعمال جديدة", category: "تحديثات المشروع", year: "2026", image: "photo_31_2026-11-27_14-16-23.jpg" },
  { id: "02", title: "تصميم داخلي مستلهم من المكان", category: "الأحداث", year: "2026", image: "photo_30_2026-11-27_14-16-23.jpg" },
  { id: "03", title: "منشور جديد من الاستوديو", category: "الأخبار", year: "2026", image: "photo_29_2026-11-27_14-16-23.jpg" },
];

const categories = ["الكل", ...Array.from(new Set(news.map((item) => item.category)))];

export default function NewsPage() {
  const [active, setActive] = useState("الكل");
  const visible = active === "الكل" ? news : news.filter((item) => item.category === active);

  return <main>
    <AnimatedNavFramer />
    <header className="mayova-page-header"><p>المجلة</p><h1>الأخبار والأحداث</h1></header>
    <section className="mayova-page-filters" aria-label="تصفية الأخبار حسب التصنيف">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={active === category ? "active" : ""}
          aria-pressed={active === category}
          onClick={() => setActive(category)}
        >
          {category}
        </button>
      ))}
    </section>
    <section className="mayova-news-grid" aria-live="polite">
      {visible.map(({ id, title, category, year, image }) => (
        <article key={id}>
          <div className="mayova-page-card-media">
            <Image src={`/projects/${image}`} alt={title} fill sizes="(max-width:900px) 100vw, 33vw" />
          </div>
          <p>{category} · {year}</p>
          <h2>{title}</h2>
        </article>
      ))}
    </section>
    <MayovaFooter />
  </main>;
}
