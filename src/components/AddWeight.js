import React, { useState } from "react";

function AddWeight({ user, updateUser }) {
  const [weight, setWeight] = useState("");

  const add = () => {
    if (!weight) {
      alert("Enter weight");
      return;
    }
    const today = new Date().toISOString().split("T")[0];
    if (user.weights.find((w) => w.date === today)) {
      alert("Already added weight for today");
      return;
    }
    const entry = { date: today, weight, time: new Date().toLocaleTimeString() };
    const updated = { ...user, weights: [...user.weights, entry] };
    updateUser(updated);
    setWeight("");
  };

  return (
    <div style={{ border: "1px solid #eee", padding: 10, borderRadius: 6, marginTop: 12 }}>
      <h4>Add Today's Weight</h4>
      <input placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} />
      <button style={{ marginLeft: 8 }} onClick={add}>Add</button>
    </div>
  );
}

export default AddWeight;
