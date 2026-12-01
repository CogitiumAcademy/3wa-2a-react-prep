type MultiplesListProps = {
  multiple: number;
  numbers: number[];
};

const MultipleList = ({ multiple, numbers }: MultiplesListProps) => {
  return (
    <div>
      <p>Multiples de {multiple} : </p>
      <ul>
        {numbers.map((num, i) => (
          <li key={i}>{num}</li>
        ))}
      </ul>
    </div>
  );
};

export default MultipleList;
