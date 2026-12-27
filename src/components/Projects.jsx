import { projects } from "../data/Projects";
import Reveal from "./Reveal";
import useSectionReveal from "../hooks/useSectionReveal";

function Projects() {
  const [sectionRef, revealed] = useSectionReveal();

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section${revealed ? " is-revealed" : ""}`}
    >
      <div className="container">
        <Reveal className="section__head">
          <p className="section__eyebrow">Portfolio</p>
          <h2 className="section__title">Projets sélectionnés</h2>
          <p className="section__lead">
            Une sélection de projets sur lesquels j'ai travaillé, entre algorithmique,
            conteneurisation et développement web.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.title} className="reveal-flex">
              <article className="project-card">
                <div className="project-card__top">
                  <span className="project-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="project-card__arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <ul className="project-card__tech">
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <a
                  className="project-card__link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Voir le code <span aria-hidden="true">→</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
