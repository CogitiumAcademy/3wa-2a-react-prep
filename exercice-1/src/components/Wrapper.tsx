import Number from "./Number";

type WrapperProps = {
  numbers: number[];
};

const Wrapper = ({ numbers }: WrapperProps) => {
  return (
    <div className="heading">
      {numbers.map((n, index) => (
        <Number key={index} value={n} />
      ))}
    </div>
  );
};

export default Wrapper;