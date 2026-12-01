import { ChangeEvent, FormEvent, useState } from "react";
import { User } from "../interfaces/User.interface";
import UsersList from "./UsersList";

type FormProps = {
  usersData: User[];
};

const Form = ({ usersData }: FormProps) => {
  const [value, setValue] = useState("");
  const [users, setUsers] = useState(usersData);
  const [message, setMessage] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value.toUpperCase());
    setMessage("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(users);

    if (value.trim() === "") {
      setMessage("Veuillez remplir le champ.");
      return;
    }

    if (users.some((user) => user.username === value.toUpperCase())) {
      setMessage("Cet utilisateur est déjà enregistré.");
      return;
    }
    setUsers((prev) => [...prev, { username: value }]);
    setValue("");
    setMessage("Utilisateur ajouté !");
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          Username:
          <input type="text" value={value} onChange={handleChange} />
        </label>
        <input type="submit" value="Add" />
      </form>
      {message && <p className="message">{message}</p>}
      <div>
        <UsersList users={users} />
      </div>
    </>
  );
};

export default Form;
