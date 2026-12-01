import { useState } from "react";
import type { DiapoImage } from "../interfaces/DiapoImage.interface";

type DiapoProps = {
  images: DiapoImage[];
};

const Diapo = ({ images }: DiapoProps) => {
  const [imageIndex, setImageIndex] = useState(0);

  const handlePrevious = () => {
    setImageIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    // Dans ce contexte, prev représente la valeur précédente de l'état imageIndex.
    // La fonction reçoit cette valeur et retourne cette valeur augmentée de 1
    
    setImageIndex((prev) => prev + 1);
  };

  const handleRandom = () => {
    if (images.length <= 1) return; // Pas besoin de random si une seule image

      let randomIndex = imageIndex;
      while (randomIndex === imageIndex) {
        randomIndex = Math.floor(Math.random() * images.length);
      }

      setImageIndex(randomIndex);
  };

  const image = images[imageIndex];

  return (
    <div>
      {images.length ? (
        <>
          {image && 
          <>
            {/* 
            Les caractères ` sont des backticks, ou accents graves inversés.
            Ils permettent de créer une chaîne de caractères appelée template literal.
            La syntaxe ${...} permet d'insérer une expression JavaScript à l'intérieur de la chaîne
            */}

            <img src={`/${image.src}`} alt={image.title} />
            <h2>{image.title || `Image n°${imageIndex + 1}`}</h2>
          </>}

          <div className="buttons">
            
            <button disabled={imageIndex === 0} onClick={handlePrevious} aria-label="Image précédente">&lt;</button>

            <button onClick={handleRandom} aria-label="Image aléatoire">?</button>

            <button disabled={imageIndex >= images.length - 1} onClick={handleNext} aria-label="Image suivante">&gt;</button>

          </div>
        </>
      ) : (
        <p>Aucune image à afficher</p>
      )}
    </div>
  );
};

export default Diapo;
