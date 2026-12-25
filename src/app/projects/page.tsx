"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import MayovaFooter from "@/components/MayovaFooter";

type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  location: string;
};

const projects: Project[] = [
  { id: "01", title: "إحساس المكان", category: "معماري", image: "photo_31_2026-11-27_14-16-23.jpg", location: "AL RIFAEE" },
  { id: "02", title: "تكوين الضوء", category: "داخلي", image: "photo_30_2026-11-27_14-16-23.jpg", location: "AL RIFAEE" },
  { id: "03", title: "الواجهة الهادئة", category: "واجهات", image: "photo_29_2026-11-27_14-16-23.jpg", location: "AL RIFAEE" },
  { id: "04", title: "نسب الحضور", category: "خارجي", image: "photo_28_2026-11-27_14-16-23.jpg", location: "AL RIFAEE" },
  { id: "05", title: "سكن الهدوء", category: "داخلي", image: "photo_27_2026-11-27_14-16-23.jpg", location: "AL RIFAEE" },
  { id: "06", title: "المشهد الحضري", category: "عمراني", image: "photo_26_2026-11-27_14-16-23.jpg", location: "AL RIFAEE" },
];

const categories = ["الكل", ...Array.from(new Set(projects.map((project) => project.category)))];

export default function ProjectsPage() {
  const [active, setActive] = useState("الكل");
  const visible = active === "الكل" ? projects : projects.filter((project) => project.category === active);

  return <main>
    <AnimatedNavFramer />
    <header className="mayova-page-header"><p>المشاريع</p><h1>مختارات الأعمال</h1></header>
    <section className="mayova-page-filters" aria-label="تصفية المشاريع حسب التصنيف">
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
    <section className="mayova-page-grid" aria-live="polite">
      {visible.map(({ id, title, category, image, location }) => (
        <article key={id}>
          <div className="mayova-page-card-media">
            <Image src={`/projects/${image}`} alt={title} fill sizes="(max-width:900px) 100vw, 50vw" />
            <span className="mayova-page-card-index" aria-hidden="true">{id}</span>
            <span className="mayova-page-card-plan" aria-hidden="true"><i /><i /><i /></span>
          </div>
          <div className="mayova-page-card-meta"><p>{category} · 2026</p><h2>{title}</h2><span>{location}</span></div>
        </article>
      ))}
    </section>
    <MayovaFooter />
  </main>;
}
