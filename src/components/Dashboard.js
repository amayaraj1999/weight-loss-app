import React, { useState } from "react";
import AddWeight from "./AddWeight";
import WeightList from "./WeightList";
import WeightLoss from "./WeightLoss";

function Dashboard({ user, setUser, users, setUsers }) {
  const [update, setUpdate] = useState(false);

  function logout() {
    setUser(null);
  }

  return (
    <div>
      <h2>Welcome, {user.email}</h2>
      <button onClick={logout}>Logout</button>
      <AddWeight user={user} setUser={setUser} users={users} setUsers={setUsers} setUpdate={setUpdate} />
      <WeightList user={user} setUser={setUser} users={users} setUsers={setUsers} update={update} />
      <WeightLoss user={user} />
    </div>
  );
}

export default Dashboard;
