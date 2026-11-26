import { useState } from "react";

const Form5 = () => {
  // useState({ username: '', email: '' }) : initialise l'état avec un objet contenant deux propriétés.
  const [fields, setFields] = useState({ username: '', email: '' });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  
    // const { name, value } = event.target; : déstructure l'élément <input> déclencheur pour récupérer son attribut name (par exemple "email") et sa valeur courante (event.target.value).
    const { name, value } = event.target;

    // setFields(prevFields => ...) : utilise la forme fonctionnelle du setter, qui reçoit l'état précédent (prevFields) de manière fiable.
    setFields(prevFields => ({
      // ...prevFields : l'opérateur de décomposition (spread operator) copie toutes les paires clé/valeur existantes dans un nouvel objet, afin de ne pas effacer les autres champs.
      ...prevFields,
      // [name]: value : les crochets indiquent une clé calculée (computed property name). JavaScript évalue la variable name (ex. "email") et écrase uniquement cette propriété dans le nouvel objet.
      [name]: value,
    }));
  }; 

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(`Saisie : ${fields.username} ; ${fields.email}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input type="text" name="username" value={fields.username} onChange={handleChange} />
      </label>
      <label>
        Email:
        <input type="email" name="email" value={fields.email} onChange={handleChange} />
      </label>
      <input type="submit" value="Envoyer" />
    </form>
  );
};

export default Form5;