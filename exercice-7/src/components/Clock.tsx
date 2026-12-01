import { useEffect, useState } from "react";

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date()); // On lit l'heure système à chaque seconde
    }, 1000);

    return () => clearInterval(interval); // Nettoyage propre
  }, []);

  /*
  time.getHours() : retourne un entier entre 0 (minuit) et 23 (23 h) selon le fuseau horaire local de la machine.
  .toString() : convertit ce nombre en chaîne de caractères (string). Cette étape est indispensable car .padStart() est une méthode des chaînes de caractères, pas des nombres.
  .padStart(2, "0") : complète la chaîne par la gauche avec le caractère "0" jusqu'à ce que sa longueur atteigne 2. Si la chaîne fait déjà deux caractères (ex. "14"), elle reste inchangée.
  */
  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");

  return (
    <div className="clock">
      Time : {hours}h {minutes}m {seconds}s
    </div>
  );
};

export default Clock;
