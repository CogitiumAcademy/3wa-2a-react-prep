import { useState } from "react";

const Form3 = () => {
  const [value, setValue] = useState("devReact");

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setValue(event.target.value);
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(`Select : ${value}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <select value={value} onChange={handleChange}>
        <option value="devReact">Alan</option>
        <option value="devSymfony">Alice</option>
        <option value="devDjango">Naoudi</option>
        <option value="devAngular">Fenley</option>
      </select>
      <input type="submit" value="Choisir" />
    </form>
  );
};

export default Form3;