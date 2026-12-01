import { ChangeEvent, useState } from "react";
import MultipleList from "./MultipleList";

type MultipleFormProps = {
  max_multiple_select?: number;
  max_multiple?: number;
};

const MultipleForm = ({
  max_multiple_select = 20,
  max_multiple = 100,
}: MultipleFormProps) => {
  const [multiple, setMultiple] = useState<number | undefined>();
  const [numbers, setNumbers] = useState<number[]>([]);

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    if (!e.target.value) {
      setMultiple(undefined);
      setNumbers([]);
      return;
    }
    const value = Number(e.target.value);
    setMultiple(value);

    const newNumbers: number[] = [];
    let mult = 1;
    let result = value * mult;

    while (result <= max_multiple) {
      newNumbers.push(result);
      mult++;
      result = value * mult;
    }

    setNumbers(newNumbers); // Un seul setNumbers avec le tableau final
  };

  return (
    <>
      <form>
        <label htmlFor="multiple">
          Choisir un nombre afin d'en calculer les multiples inférieurs ou égaux à 100 :
          <select name="multiple" id="multiple" onChange={handleChange}>
            <option value="">-- Choisir un nombre --</option>
            {Array.from({ length: max_multiple_select }).map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
      </form>
      {multiple && <MultipleList numbers={numbers} multiple={multiple} />}
    </>
  );
};

export default MultipleForm;
