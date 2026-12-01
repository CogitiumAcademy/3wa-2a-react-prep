import { useSearchParams } from 'react-router';

const Success = () => {
  const [searchParams] = useSearchParams();
  const message = searchParams.get('message') ?? 'invité';
  return <p>Bienvenue, {message} !</p>;
};

export default Success;