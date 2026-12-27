import { useEffect, useState } from "react";

/**
 * Effet machine à écrire : le texte s'écrit, reste affiché un instant,
 * puis s'efface progressivement, en boucle.
 */
export default function useTypewriter(
  text,
  { typeSpeed = 120, deleteSpeed = 60, holdTime = 2400, restartDelay = 550 } = {},
) {
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let delay;
    if (!deleting && index === text.length) {
      delay = holdTime;
    } else if (deleting && index === 0) {
      delay = restartDelay;
    } else {
      delay = deleting ? deleteSpeed : typeSpeed;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && index === text.length) {
        setDeleting(true);
      } else if (deleting && index === 0) {
        setDeleting(false);
      } else {
        setIndex((current) => (deleting ? current - 1 : current + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [index, deleting, text, typeSpeed, deleteSpeed, holdTime, restartDelay, reducedMotion]);

  if (reducedMotion) return text;
  return text.slice(0, index);
}
