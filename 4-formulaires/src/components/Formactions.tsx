const Form7 = () => {
  const handleSubmit = (formData: FormData) => {
    const username = formData.get('username');
    const firstname = formData.get('firstname');

    console.log('New User :', username, 'Firstname :', firstname);
  };

  return (
    <form action={handleSubmit}>
      
      <label htmlFor="username">Username :
        <input
          id="username"
          type="text"
          name="username"
          required
        />
      </label>

      <label htmlFor="firstname">Firstname :
        <input
          id="firstname"
          type="text"
          name="firstname"
          required
        />
      </label>

      <button type="submit">Ajouter</button>
    </form>
  );
};

// Champs contrôlés (useState + onChange) : à privilégier lorsque l'interface doit réagir en temps réel à chaque saisie (validation immédiate, masquage/formatage de texte, état dynamique d'un bouton ou synchronisation de l'état React).

//<form action={...}> avec FormData : à privilégier pour les soumissions classiques où l'on n'a besoin de lire et traiter les valeurs qu'au moment de la validation du formulaire, avec moins de code et sans re-rendu à chaque frappe.

export default Form7;