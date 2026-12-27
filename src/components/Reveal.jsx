/**
 * Enveloppe un élément à révéler.
 * L'animation est déclenchée par la section parente (classe `is-revealed`),
 * ce qui permet à tous les éléments d'une section de bouger simultanément.
 */
function Reveal({ children, className = "", as: Tag = "div" }) {
  const classes = ["reveal", className].filter(Boolean).join(" ");
  return <Tag className={classes}>{children}</Tag>;
}

export default Reveal;
