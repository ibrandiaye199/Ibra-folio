import useTypewriter from "../hooks/useTypewriter";
import LiveClock from "./LiveClock";

const STATS = [
  { value: "3+", label: "Projets réalisés" },
  { value: "9", label: "Technologies pratiquées" },
  { value: "Dakar", label: "Sénégal" },
];

const CODE_LINES = [
  [
    { text: "const", tone: "key" },
    { text: " " },
    { text: "ibra", tone: "var" },
    { text: " = {", tone: "punct" },
  ],
  [
    { text: "  rôle", tone: "prop" },
    { text: ": " },
    { text: '"Étudiant en Génie Logiciel"', tone: "str" },
    { text: "," },
  ],
  [
    { text: "  localisation", tone: "prop" },
    { text: ": " },
    { text: '"Dakar, Sénégal"', tone: "str" },
    { text: "," },
  ],
  [
    { text: "  objectif", tone: "prop" },
    { text: ": " },
    { text: '"Stage en développement"', tone: "str" },
    { text: "," },
  ],
  [
    { text: "  stack", tone: "prop" },
    { text: ": [" },
    { text: '"React"', tone: "str" },
    { text: ", " },
    { text: '"Java"', tone: "str" },
    { text: ", " },
    { text: '"Python"', tone: "str" },
    { text: "," },
  ],
  [
    { text: "    " },
    { text: '"Docker"', tone: "str" },
    { text: "]," },
  ],
  [
    { text: "  statut", tone: "prop" },
    { text: ": " },
    { text: '"Ouvert aux opportunités"', tone: "str" },
    { text: "," },
  ],
  [{ text: "};", tone: "punct" }],
];

function Hero() {
  const typedName = useTypewriter("Ibra Ndiaye");

  return (
    <section id="hero" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="badge">
            <span className="badge__dot" aria-hidden="true" />
            Disponible pour un stage
          </p>

          <p className="hero__hello">Bonjour, je suis</p>

          <h1 className="hero__name" aria-label="Ibra Ndiaye">
            <span className="hero__typed" aria-hidden="true">
              {typedName}
            </span>
            <span className="hero__caret" aria-hidden="true" />
          </h1>

          <p className="hero__role">Étudiant en Génie Logiciel</p>

          <p className="hero__subtitle">
            À la recherche d'un stage pour mettre mes compétences en pratique. Je conçois des
            applications web modernes, propres et utiles.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              Voir mes projets <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className="btn btn--outline">
              Me contacter
            </a>
          </div>

          <dl className="hero__stats">
            {STATS.map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="code-card">
            <div className="code-card__bar">
              <span className="code-card__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="code-card__file">profil.js</span>
              <LiveClock />
            </div>
            <pre className="code-card__body">
              <code>
                {CODE_LINES.map((line, lineIndex) => (
                  <span className="code-line" key={lineIndex}>
                    {line.map((token, tokenIndex) => (
                      <span
                        key={tokenIndex}
                        className={token.tone ? `tok-${token.tone}` : undefined}
                      >
                        {token.text}
                      </span>
                    ))}
                    {"\n"}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
