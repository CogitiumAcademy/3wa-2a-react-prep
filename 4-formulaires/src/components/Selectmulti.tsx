import { useState } from "react";

const Form4 = () => {
  const [selectedValues, setSelectedValues] = useState<string[]>(["a", "b", "c"]);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const options = Array.from(event.target.selectedOptions);
    const values = options.map(option => option.value);
    setSelectedValues(values);
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(`Select multiple : ${selectedValues.join(" ; ")}`);
    //console.log(`Select multiple : ${selectedValues}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <select multiple={true} value={selectedValues} onChange={handleChange}>
        <option value="a">Option A</option>
        <option value="b">Option B</option>
        <option value="c">Option C</option>
        <option value="d">Option D</option>
      </select>
      <input type="submit" value="Choisir" />
    </form>
  );
};

export default Form4;