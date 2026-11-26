import type { SubmitEvent } from 'react';

const Action = () => {

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log('Formulaire envoyé !');
  };

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">
        Envoyer
      </button>
    </form>
  );
};

export default Action;