import { useEffect } from "react";
import { useUser } from "../hooks/useUser";
import "../style/userpanel.scss";
import UserCard from "./UserCard";

const UserPanel = () => {
  const { users, handleGetUsers } = useUser();

  useEffect(() => {
    handleGetUsers();
  }, []);

  return (
    <div className="user-panel">
      {Object.keys(users).map((key) => (
        <div className="section" key={key}>
          <h3>{key}</h3>
          <div className="users">
            {users[key].length > 0 ? (
              users[key].map((user) => <UserCard key={user._id} user={user} />)
            ) : (
              <p>No users in this category</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserPanel;
