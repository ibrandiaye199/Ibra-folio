import Reveal from "./Reveal";
import useSectionReveal from "../hooks/useSectionReveal";

const FACTS = [
  {
    title: "Formation",
    text: "Étudiant en Génie Logiciel, passionné par l'informatique et le développement.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10 12 5 2 10l10 5 10-5Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
      </svg>
    ),
  },
  {
    title: "Localisation",
    text: "Dakar, Sénégal — ouvert aux opportunités sur place comme à distance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "Objectif",
    text: "Décrocher un stage pour progresser sur des projets réels et enrichir mon expérience.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
];

function About() {
  const [sectionRef, revealed] = useSectionReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section${revealed ? " is-revealed" : ""}`}
    >
      <div className="container">
        <Reveal className="section__head">
          <p className="section__eyebrow">À propos</p>
          <h2 className="section__title">Passionné par le développement logiciel</h2>
        </Reveal>

        <div className="about">
          <Reveal className="about__text">
            <p>
              Je suis étudiant en informatique à Dakar, passionné par le développement logiciel.
              J'apprends chaque jour de nouvelles technologies et j'aime transformer des idées en
              projets concrets.
            </p>
            <p>
              Mon objectif est de rejoindre une équipe dynamique pour un stage, afin de mettre mes
              compétences en pratique et de continuer à progresser sur des projets réels.
            </p>
            <p className="about__quote">
              « Apprendre, construire, améliorer — un projet à la fois. »
            </p>
          </Reveal>

          <div className="about__cards">
            {FACTS.map((fact) => (
              <Reveal key={fact.title} className="reveal-flex">
                <article className="info-card">
                  <span className="info-card__icon" aria-hidden="true">
                    {fact.icon}
                  </span>
                  <div>
                    <h3>{fact.title}</h3>
                    <p>{fact.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
