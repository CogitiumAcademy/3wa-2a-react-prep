import { useParams } from 'react-router';

const Post = () => {
  const { postId } = useParams<{ postId: string }>();
  return <main><h1>Article : {postId}</h1></main>;
  /* ATTENTION
  useParams() renvoie des paramètres sous forme de chaînes de caractères potentiellement absentes. Pour utiliser un identifiant numérique, convertissez-le et vérifiez qu’il est valide
  */
};

export default Post;