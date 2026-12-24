import Image from "next/image";
import Link from "next/link";

export default function AssemblyHero() {
  return (
    <section id="home" className="assembly-section" aria-labelledby="hero-title">
      <div className="assembly-fixed">
        <Image
          src="/projects/photo_31_2026-11-27_14-16-23.jpg"
          alt="مشهد معماري من أعمال AL RIFAEE"
          fill
          priority
          sizes="100vw"
          className="assembly-bg"
        />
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
