import { useEffect, useState } from "react";

const Timer = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Au montage : on lance l'intervalle
    const interval = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);

    // Nettoyage : au démontage
    return () => {
      clearInterval(interval); // évite les fuites mémoire
      console.log("Interval cleared");
    };
  }, []); // on le lance une seule fois au montage

  return <p>Temps écoulé : {count} secondes</p>;
};

export default Timer;