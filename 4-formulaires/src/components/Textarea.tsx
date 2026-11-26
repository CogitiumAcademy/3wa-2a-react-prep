import { useState } from "react";

const Form2 = () => {
  const [value, setValue] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(event.target.value);
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(`Saisie : ${value}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea value={value} onChange={handleChange} />
      <input type="submit" value="Add" />
    </form>
  );
};

export default Form2;