const LINKS = [
  { href: "#about", label: "À propos" },
  { href: "#skills", label: "Compétences" },
  { href: "#projects", label: "Projets" },
  { href: "#contact", label: "Contact" },
];

const YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#hero" className="brand">
            Ibra<span className="brand__dot">.</span>
          </a>
          <p>Étudiant en Génie Logiciel — Dakar, Sénégal</p>
        </div>

        <nav aria-label="Navigation de pied de page">
          <ul className="footer__links">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer__bottom">
        <p>© {YEAR} Ibra Ndiaye. Tous droits réservés.</p>
        <p>
          Conçu et développé avec <span className="footer__accent">React</span> et{" "}
          <span className="footer__accent">Vite</span>.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
