import { useEffect, useState } from "react";

const pad = (value) => String(value).padStart(2, "0");

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

/**
 * Horloge en direct (heure locale) affichée dans la barre de la carte de code.
 * Le tick est aligné sur le début de chaque seconde pour rester précis.
 */
function LiveClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let intervalId;

    const timeoutId = window.setTimeout(() => {
      setNow(new Date());
      intervalId = window.setInterval(() => setNow(new Date()), 1000);
    }, 1000 - (Date.now() % 1000));

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  const hours = pad(now.getHours());
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());

  return (
    <span
      className="live-clock"
      title={`Heure locale — ${dateFormatter.format(now)}`}
      aria-label={`Heure actuelle : ${hours} heures ${minutes} minutes ${seconds} secondes`}
    >
      <span className="live-clock__dot" aria-hidden="true" />
      <span className="live-clock__digits" aria-hidden="true">
        <span className="live-clock__unit">{hours}</span>
        <span className="live-clock__sep">:</span>
        <span className="live-clock__unit">{minutes}</span>
        <span className="live-clock__sep">:</span>
        <span className="live-clock__unit">{seconds}</span>
      </span>
    </span>
  );
}

export default LiveClock;
