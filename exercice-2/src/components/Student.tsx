type StudentProps = {
  name: string;
  notes: number[];
};

export const Student = ({ name, notes }: StudentProps) => {
  return (

      <tr>
          <td>{name}</td>
          <td>{notes.length > 0
              ? Math.round(notes.reduce((acc, cur) => acc + cur) / notes.length)
              : "Pas de notes"}</td>
      </tr>

  );
};
