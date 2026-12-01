import { ChangeEvent, FormEvent, useState } from "react";

type FormProps = {
  random: number;
};

const Form = ({ random }: FormProps) => {
  const [number, setNumber] = useState("");
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [bingo, setBingo] = useState(false);
  const [count, setCount] = useState(0);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const guess = Number(number);

    if (
      number.trim() === "" ||
      !Number.isInteger(guess) ||
      guess < 1 ||
      guess > 100
    ) {
      setError("Veuillez saisir un entier entre 1 et 100.");
      return;
    }

    if (guess < min || guess > max) {
      setError(`Choisissez un nombre entre ${min} et ${max}.`);
      return;
    }

    setCount((c) => c + 1);

    if (guess === random) {
      setBingo(true);
      return;
    } else if (guess < random) {
      setMin(guess + 1);
    } else {
      setMax(guess - 1);
    }
    setNumber("");
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNumber(e.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>Trouvez le nombre entre 1 et 100</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={number}
          onChange={handleChange}
          disabled={bingo}
          min={1}
          max={100}
        />
        <button type="submit" disabled={bingo}>
          Valider
        </button>
      </form>
      {error && <p role="alert">{error}</p>}

      {bingo ? (
        <p style={{ color: "green", fontWeight: "bold" }}>
          Bravo ! Trouvé en {count} essai{count > 1 ? "s" : ""}
        </p>
      ) : (
        <p>
          Le nombre est entre {min} et {max}
        </p>
      )}
    </div>
  );
};

export default Form;
