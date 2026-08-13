import React, { useState } from "react";
import styles from "./styles/Users.module.css";

const Users = () => {
  const mockData = [
    { username: "Ola Normann", email: "ola.normann@norge.no" },
    { username: "Torleif", email: "torleif@kodehode.no" },
    { username: "Jan Egil", email: "jan.egil@kodehode.no" },
    { username: "Sander", email: "sander@kodehode.no" },
  ];
  const [data, setData] = useState(mockData);
  const [newUser, setNewUser] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleClick = () => {
    if(!newUser.username.trim()|| !newUser.email.trim()) return;
    setData((prev) => [...prev, newUser]);
    setNewUser({});
  };

  return (
    <div>
      {data.map((data, index) => (
        <div key={index} className={styles.card}>
          <p>{data.username}</p>
          <p>{data.email}</p>
        </div>
      ))}

<div className="card">
      <input
        type="text"
        name="username"
        placeholder="Username..."
        value={newUser.username || ""}
        onChange={handleChange}
      />
      <input
        type="text"
        name="email"
        placeholder="Email..."
        value={newUser.email || ""}
        onChange={handleChange}
      />
      <button onClick={handleClick}>Add User</button>
      </div>
    </div>
  );
};

export default Users;
