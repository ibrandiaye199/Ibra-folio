import { useEffect, useRef, useState } from "react";

function shouldRevealImmediately() {
  if (typeof window === "undefined") return false;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return prefersReduced || !("IntersectionObserver" in window);
}

/**
 * Détecte l'entrée d'une section dans le viewport.
 * Tous les éléments `.reveal` qu'elle contient s'animent alors simultanément.
 */
export default function useSectionReveal() {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(shouldRevealImmediately);

  useEffect(() => {
    if (revealed) return undefined;

    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setRevealed(true);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [revealed]);

  return [ref, revealed];
}
