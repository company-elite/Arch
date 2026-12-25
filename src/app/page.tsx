import Image from "next/image";
import Link from "next/link";
import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import AssemblyHero from "@/components/AssemblyHero";
import MayovaProjects from "@/components/MayovaProjects";
import MayovaFooter from "@/components/MayovaFooter";
import ScrollReveal from "@/components/ScrollReveal";
import HowItWorks from "@/components/ui/how-it-works";

const services = [
  { number: "01", title: "تصميم معماري", description: "تصاميم ومخططات ومساقط وواجهات متكاملة." },
  { number: "02", title: "تصميم داخلي", description: "هوية مساحية وتشطيبات وأثاث وإضاءة." },
  { number: "03", title: "نمذجة ورسم", description: "نماذج ثلاثية الأبعاد ومقاطع ومناظير واقعية." },
  { number: "04", title: "التخطيط العمراني", description: "دراسات موقعية وتنظيمات ومخططات استخدامات." },
];

const principles = [
  { number: "01", title: "الإنسان", description: "نبدأ بفهم احتياجات الناس وتجربتهم اليومية داخل المكان." },
  { number: "02", title: "السياق", description: "نقرأ الموقع والغرض قبل صياغة الحل المعماري والتصميمي." },
  { number: "03", title: "التوازن", description: "نوازن بين الجمال والوظيفة والتفاصيل التي تدوم." },
];

export default function Home() {
  return (
    <main className="studio-site">
      <ScrollReveal />
      <AnimatedNavFramer />
      <AssemblyHero />

      <section id="about" className="studio-about studio-section">
        <header className="studio-section-heading" data-reveal>
          <p>من نحن</p>
          <h2>نصنع مساحات عصرية بتصميم خالد.</h2>
          <span className="studio-heading-rule" aria-hidden="true" />
        </header>
        <div className="studio-about-content" data-reveal>
          <div className="studio-about-image">
            <span className="studio-about-plan" aria-hidden="true">
              <span className="studio-compass-n">N</span>
              <span className="studio-compass-s">S</span>
              <span className="studio-compass-e">E</span>
              <span className="studio-compass-w">W</span>
              <i /><i /><i />
            </span>
            <Image
              src="/projects/photo_31_2026-11-27_14-16-23.jpg"
              alt="مشهد معماري من أعمال AL RIFAEE"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="studio-about-copy">
            <h3>كل مساحة تحمل قصة تنتظر أن تُروى.</h3>
            <p>
              يؤمن AL RIFAEE بأن العمارة تبدأ بفهم الإنسان والمكان والغرض. نعمل عبر العمارة والتصميم الداخلي والواجهات والتخطيط، ونبني حلولاً متوازنة بين الجمال والوظيفة والأثر الدائم.
            </p>
            <p>
              يقود الاستوديو أحمد م. رفاعي، مهندس معماري ومصمم، برؤية تهتم بالتفاصيل المادية وتجربة المكان من الفكرة الأولى حتى اكتمال المشروع.
            </p>
            <Link className="studio-text-link" href="/about">اكتشفوا الاستوديو <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="studio-portfolio-band" aria-labelledby="portfolio-title">
        <header className="studio-section-heading" data-reveal>
          <p>معرض الأعمال</p>
          <h2 id="portfolio-title">مختارات من مشاريعنا</h2>
          <span className="studio-heading-rule" aria-hidden="true" />
        </header>
        <MayovaProjects />
        <div className="studio-centered-action">
          <Link className="studio-outline-button" href="/projects">عرض جميع المشاريع</Link>
        </div>
      </section>

      <section id="services" className="studio-services studio-section">
        <header className="studio-section-heading" data-reveal>
          <p>خدماتنا</p>
          <h2>حلول متكاملة مصممة بعناية.</h2>
          <span className="studio-heading-rule" aria-hidden="true" />
        </header>
        <HowItWorks
          features={services.map((service) => ({
            number: service.number,
            title: service.title,
            description: service.description,
          }))}
        />
      </section>

      <section id="principles" className="studio-principles-band">
        <header className="studio-section-heading" data-reveal>
          <p>فلسفتنا</p>
          <h2>تصميم ينطلق من المكان والإنسان.</h2>
          <span className="studio-heading-rule" aria-hidden="true" />
        </header>
        <HowItWorks
          features={principles.map((principle) => ({
            number: principle.number,
            title: principle.title,
            description: principle.description,
          }))}
          className="studio-how-it-works--principles"
          stepPositions={[
            { className: "md:absolute md:top-[10%] md:right-[0]", rotate: "rotate-8" },
            { className: "md:absolute md:top-[36%] md:left-[0]", rotate: "-rotate-8" },
            { className: "md:absolute md:top-[86%] md:right-[0]", rotate: "rotate-8" },
          ]}
        />
      </section>

      <section id="contact" className="studio-contact studio-section">
        <div className="studio-contact-copy" data-reveal>
          <p className="studio-eyebrow">التواصل</p>
          <h2>لنصنع مساحة ذات معنى.</h2>
          <p>شاركونا فكرتكم، وسنبدأ معاً بفهم احتياجات المشروع ومكانه.</p>
          <a className="studio-gold-button" href="mailto:archahmadrefaee@gmail.com">archahmadrefaee@gmail.com</a>
        </div>
        <div className="studio-contact-image" data-reveal>
          <Image
            src="/projects/photo_30_2026-11-27_14-16-23.jpg"
            alt="تفاصيل من مشروع تصميم داخلي لـ AL RIFAEE"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      <MayovaFooter />
    </main>
  );
}
