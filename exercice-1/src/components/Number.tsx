type Props = {
  value: number;
};

const Number = ({ value }: Props) => {
  return <p className="cubed">{value ** 3}</p>;
};

export default Number;
