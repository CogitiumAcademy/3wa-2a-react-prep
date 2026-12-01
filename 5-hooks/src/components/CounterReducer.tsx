import { useReducer } from 'react';

type State = {
  count: number;
};

// Cette syntaxe TypeScript définit un type union discriminé (ou discriminated union) nommé Action. Elle indique qu'une valeur de type Action peut être soit un objet contenant exactement { type: 'increment' }, soit un objet contenant exactement { type: 'decrement' }.
type Action =
  | { type: 'increment' }
  | { type: 'decrement' };

const initialState: State = {
  count: 0
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };

    case 'decrement':
      return { count: state.count - 1 };
  }
};

const CounterReducer = () => {

  // renvoie un tableau de deux éléments : l'état courant (state) et la fonction stable dispatch
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Compteur : {state.count}</p>

      <button onClick={() => dispatch({ type: 'decrement' })}>
        -
      </button>

      {/* la fonction fléchée est appelée au clic sur le bouton +. Elle exécute dispatch avec l'action { type: 'increment' } 
      Écrire onClick={dispatch({ type: 'increment' })} appellerait dispatch immédiatement pendant le rendu */}
      <button onClick={() => dispatch({ type: 'increment' })}>
        +
      </button>
    </div>
  );
};

export default CounterReducer;