import { Student } from "./components/Student";

const students = [
  { notes: [12, 11, 10], name: "Alan" },
  { notes: [18, 10, 19], name: "Alice" },
  { notes: [10, 9, 11], name: "Bernard" },
  { notes: [11, 17, 19], name: "Sophie" },
];

function App() {
  return (

    <table className="table table-striped">
      <thead>
        <tr>
          <th>Prénom</th>
          <th>Moyenne</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, i) => (
          <Student key={i} name={student.name} notes={student.notes} />
        ))}
      </tbody>
    </table>
  );
}

export default App;
