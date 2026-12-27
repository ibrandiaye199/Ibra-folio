import Reveal from "./Reveal";
import useSectionReveal from "../hooks/useSectionReveal";

const GROUPS = [
  {
    title: "Langages & données",
    description: "Bases solides en programmation et en modélisation de données.",
    items: ["Python", "Java", "JavaScript", "SQL / Oracle"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    title: "Web & conception",
    description: "Interfaces modernes et conception structurée de systèmes.",
    items: ["React", "CSS", "UML"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 17 9 5 9-5" />
      </svg>
    ),
  },
  {
    title: "Outils & environnement",
    description: "Maîtrise des outils de développement et des systèmes.",
    items: ["Docker", "Linux", "Git"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    ),
  },
];

function Skills() {
  const [sectionRef, revealed] = useSectionReveal();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section${revealed ? " is-revealed" : ""}`}
    >
      <div className="container">
        <Reveal className="section__head">
          <p className="section__eyebrow">Compétences</p>
          <h2 className="section__title">Mes outils du quotidien</h2>
          <p className="section__lead">
            Les technologies que j'utilise pour apprendre, concevoir et construire des projets.
          </p>
        </Reveal>

        <div className="skills-grid">
          {GROUPS.map((group) => (
            <Reveal key={group.title} className="reveal-flex">
              <article className="skill-card">
                <span className="skill-card__icon" aria-hidden="true">
                  {group.icon}
                </span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul className="skill-card__tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
