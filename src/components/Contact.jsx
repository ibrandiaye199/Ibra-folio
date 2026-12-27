import Reveal from "./Reveal";
import useSectionReveal from "../hooks/useSectionReveal";

const EMAIL = "iscondiaye199@gmail.com";
const PHONE_DISPLAY = "+221 76 732 32 92";
const PHONE_HREF = "tel:+221767323292";
// TODO : remplacer par l'URL de ton vrai profil GitHub
const GITHUB_URL = "https://github.com/ton-compte";

function Contact() {
  const [sectionRef, revealed] = useSectionReveal();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`section${revealed ? " is-revealed" : ""}`}
    >
      <div className="container">
        <Reveal className="contact-card">
          <p className="section__eyebrow section__eyebrow--center">Contact</p>
          <h2 className="section__title">Travaillons ensemble</h2>
          <p className="contact-card__text">
            Je cherche un stage : n'hésitez pas à m'écrire ou à m'appeler ! Que ce soit pour une
            opportunité, une collaboration ou simplement échanger autour d'un projet.
          </p>

          <div className="contact-card__details">
            <a className="contact-detail" href={`mailto:${EMAIL}`}>
              <span className="contact-detail__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <span className="contact-detail__text">
                <span className="contact-detail__label">Email</span>
                <span className="contact-detail__value">{EMAIL}</span>
              </span>
            </a>

            <a className="contact-detail" href={PHONE_HREF}>
              <span className="contact-detail__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </span>
              <span className="contact-detail__text">
                <span className="contact-detail__label">Téléphone</span>
                <span className="contact-detail__value">{PHONE_DISPLAY}</span>
              </span>
            </a>
          </div>

          <div className="contact-card__actions">
            <a className="btn btn--primary" href={`mailto:${EMAIL}`}>
              M'écrire par email
            </a>
            <a className="btn btn--outline" href={PHONE_HREF}>
              Appeler
            </a>
            <a className="btn btn--outline" href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
