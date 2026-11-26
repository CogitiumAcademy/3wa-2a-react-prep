import { useState } from "react";

const Form6 = () => {
  const [accepted, setAccepted] = useState<boolean>(false);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(`Select : ${accepted}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        <input
          type="checkbox"
          checked={accepted}
          // À chaque clic ou bascule sur la case, une fonction fléchée met à jour accepted avec l'état coché ou non coché (event.target.checked), et le libellé est rendu cliquable grâce à la balise <label>
          onChange={(event) => setAccepted(event.target.checked)}
        />
        J'accepte les conditions
      </label>
      <input type="submit" value="Valider" />
    </form>
  );
};

export default Form6;