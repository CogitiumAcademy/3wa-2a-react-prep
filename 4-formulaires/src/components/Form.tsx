import { useState } from "react";

const Form = () => {
  const [value, setValue] = useState<string>("");

  /*
  event : l'objet d'événement synthétique fourni par React, qui unifie le comportement des événements selon les navigateurs.
  React.ChangeEvent<HTMLInputElement> : l'annotation TypeScript qui précise que l'événement de changement provient spécifiquement d'un élément HTML <input>. Cela permet à l'éditeur et au compilateur de vérifier l'existence de propriétés comme target.value.
  event.target : la référence vers l'élément DOM précis qui a déclenché l'événement (ici, le champ <input>).
  event.target.value : la chaîne de caractères actuellement présente dans le champ après la modification.
  setValue(...) : la fonction setter de useState qui enregistre cette nouvelle valeur et demande à React de re-rendre le composant.
  */

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(`New User : ${value}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Username:
        <input type="text" value={value} onChange={handleChange} />
      </label>
      <input type="submit" value="Add" />
    </form>
  );
};

export default Form;