import { useEffect, useState } from "react";
import Form from "./Form";

const RandomNumber = () => {
  const [random, setRandom] = useState<number | null>(null);

  useEffect(() => {
    setRandom(Math.floor(Math.random() * 100) + 1);
  }, []);

  return random ? <Form random={random} /> : <p>Chargement...</p>;
};

export default RandomNumber;
