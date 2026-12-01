import { useSearchParams } from 'react-router';

const Bananas = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const quantity = searchParams.get('banana');

  return (
    <main>
      <p>Nombre de bananes : {quantity ?? 'Non défini'}</p>
      <button onClick={() => setSearchParams({ banana: '3' })}>
        Définir à 3
      </button>
      <button onClick={() => setSearchParams({ banana: '0' })}>
        Définir à 0
      </button>
      <button onClick={() => setSearchParams({})}>
        Supprimer le paramètre
      </button>
    </main>
  );
};

export default Bananas;