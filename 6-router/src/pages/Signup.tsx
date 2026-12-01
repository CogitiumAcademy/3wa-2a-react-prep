import type { FormEvent } from 'react';
import { useNavigate } from 'react-router';

const Signup = () => {
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Simulation d'une inscription réussie
    navigate('/success?message=Alan', { replace: true });
  };

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">S'inscrire</button>
    </form>
  );
};

export default Signup;