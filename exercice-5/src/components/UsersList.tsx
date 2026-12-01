import { User } from "../interfaces/User.interface";

type UserListProps = {
  users: User[];
};

const UsersList = ({ users }: UserListProps) => (
  <ul>
    {users.map((user, i) => (
      <li key={user.username}>{user.username}</li>
    ))}
  </ul>
);

export default UsersList;
