import Image from "next/image";
import Link from "next/link";

const projects = [
  { id: "01", title: "إحساس المكان", category: "معماري", cover: "photo_31_2026-11-27_14-16-23.jpg" },
  { id: "02", title: "تكوين الضوء", category: "داخلي", cover: "photo_30_2026-11-27_14-16-23.jpg" },
  { id: "03", title: "الواجهة الهادئة", category: "واجهات", cover: "photo_29_2026-11-27_14-16-23.jpg" },
  { id: "04", title: "نسب الحضور", category: "خارجي", cover: "photo_28_2026-11-27_14-16-23.jpg" },
  { id: "05", title: "سكن الهدوء", category: "داخلي", cover: "photo_27_2026-11-27_14-16-23.jpg" },
  { id: "06", title: "المشهد الحضري", category: "عمراني", cover: "photo_26_2026-11-27_14-16-23.jpg" },
];

export default function MayovaProjects() {
  return (
    <div id="projects" className="studio-project-grid">
      {projects.map((project) => (
        <article className="studio-project-card" key={project.id} data-reveal>
          <Link href="/projects" aria-label={`استكشف مشروع ${project.title}`}>
            <div className="studio-project-image">
              <Image
                src={`/projects/${project.cover}`}
                alt={`${project.title} — مشروع ${project.category} من AL RIFAEE`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
              />
              <span className="studio-project-index" aria-hidden="true">{project.id}</span>
              <span className="studio-project-plan" aria-hidden="true">
                <span className="studio-project-compass-n">N</span>
                <span className="studio-project-compass-s">S</span>
                <span className="studio-project-compass-e">E</span>
                <span className="studio-project-compass-w">W</span>
                <i /><i /><i />
              </span>
            </div>
            <div className="studio-project-overlay">
              <span>{project.category} · {project.id}</span>
              <h3>{project.title}</h3>
              <span className="studio-project-arrow" aria-hidden="true">↗</span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
