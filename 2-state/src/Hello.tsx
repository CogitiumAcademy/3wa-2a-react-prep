import { useState } from "react";

const Hello = () => {
  const [message, setMessage] = useState<string>("");

  const handleClick = () => {
    setMessage("Bonjour");
    //setMessage(12);
  };

  const handleClick2 = () => {
    setMessage("Au revoir");
  };

  function makeChoice(choice: string){
    alert("Votre choix est " + choice);
  } 

  return (
    <div>
      <p>{message}</p>
      <button onClick={handleClick}>Dire bonjour</button>
      <button onClick={handleClick2}>Dire au revoir</button>
      <button onClick={() => makeChoice('choix1')}>Your choice</button>
    </div>
  );
};

export default Hello;