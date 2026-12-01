import "./App.css";
import Form from "./components/Form";
import { User } from "./interfaces/User.interface";

const users: User[] = [{ username: "ALICE" }, { username: "BOB" }];

function App() {
  return (
    <>
      <Form usersData={users} />
    </>
  );
}

export default App;
