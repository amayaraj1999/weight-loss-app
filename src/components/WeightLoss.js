import React, { useState } from "react";

function WeightLoss({ user }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [result, setResult] = useState(null);

  const check = () => {
    if (!from || !to) {
      alert("Select both dates");
      return;
    }
    const f = user.weights.find((w) => w.date === from);
    const t = user.weights.find((w) => w.date === to);
    if (!f || !t) {
      alert("No weight entries found for dates");
      return;
    }
    const diff = parseFloat(f.weight) - parseFloat(t.weight);
    setResult(diff);
  };

  return (
    <div style={{ border: "1px solid #eee", padding: 10, borderRadius: 6, marginTop: 12 }}>
      <h4>Weight Loss Between Dates</h4>
      <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
      <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
      <button onClick={check}>Check</button>
      {result !== null && (
        <p style={{ marginTop: 8 }}>
          {result > 0 ? `You lost ${result} kg` : result < 0 ? `You gained ${Math.abs(result)} kg` : "No change"}
        </p>
      )}
    </div>
  );
}

export default WeightLoss;
