import { useRef } from 'react';

const Form = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    // ?. (chaînage optionnel / optional chaining) : si inputRef.current vaut null ou undefined, l'expression s'arrête proprement sans lever d'erreur (TypeError: Cannot read properties of null).
    inputRef.current?.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />

      <button onClick={handleClick}>
        Donner le focus
      </button>
    </div>
  );
};

export default Form;