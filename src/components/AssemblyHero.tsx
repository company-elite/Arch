"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const heroImages = [
  "/projects/photo_31_2026-11-27_14-16-23.jpg",
  "/projects/photo_30_2026-11-27_14-16-23.jpg",
  "/projects/photo_29_2026-11-27_14-16-23.jpg",
  "/projects/photo_28_2026-11-27_14-16-23.jpg",
  "/projects/photo_27_2026-11-27_14-16-23.jpg",
];

export default function AssemblyHero() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="home" className="assembly-section" aria-labelledby="hero-title">
      <div className="assembly-fixed">
        {heroImages.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt={index === activeImage ? "مشهد معماري من أعمال AL RIFAEE" : ""}
            fill
            priority={index === 0}
            sizes="100vw"
            className={`assembly-bg ${index === activeImage ? "active" : ""}`}
            aria-hidden={index !== activeImage}
          />
        ))}
        <div className="assembly-shade" aria-hidden="true" />
        <div className="assembly-name" data-reveal>
          <p className="studio-eyebrow">استوديو العمارة والتصميم</p>
          <h1 id="hero-title">AL RIFAEE</h1>
          <p>تصاميم داخلية ومعمارية بتفاصيل خالدة</p>
          <div className="assembly-actions">
            <Link className="assembly-primary-action" href="#contact">تواصل معنا</Link>
            <Link className="assembly-secondary-action" href="#projects">شاهد الأعمال</Link>
          </div>
        </div>
        <a className="studio-scroll-cue" href="#about" aria-label="انتقل إلى نبذة عن الاستوديو">
          <span aria-hidden="true" /> اكتشفوا الاستوديو
        </a>
      </div>
    </section>
  );
}
