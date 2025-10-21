import React, { useState } from "react";

function WeightList({ user, updateUser }) {
  const [page, setPage] = useState(1);
  const perPage = 5;
  const weights = user.weights.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  const totalPages = Math.max(1, Math.ceil(weights.length / perPage));
  const start = (page - 1) * perPage;
  const shown = weights.slice(start, start + perPage);

  const edit = (date) => {
    const nw = prompt("Enter new weight:");
    if (!nw) return;
    const updatedWeights = user.weights.map((w) => (w.date === date ? { ...w, weight: nw } : w));
    updateUser({ ...user, weights: updatedWeights });
  };

  const del = (date) => {
    if (!window.confirm("Delete this entry?")) return;
    const updatedWeights = user.weights.filter((w) => w.date !== date);
    updateUser({ ...user, weights: updatedWeights });
    if (start >= updatedWeights.length && page > 1) setPage(page - 1);
  };

  return (
    <div style={{ border: "1px solid #eee", padding: 10, borderRadius: 6, marginTop: 12 }}>
      <h4>Your Weights</h4>
      {weights.length === 0 ? (
        <p>No records</p>
      ) : (
        <>
          <table border="1" cellPadding="6" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Weight</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((w) => (
                <tr key={w.date}>
                  <td>{w.date}</td>
                  <td>{w.weight}</td>
                  <td>{w.time}</td>
                  <td>
                    <button onClick={() => edit(w.date)}>Edit</button>{" "}
                    <button onClick={() => del(w.date)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 8 }}>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
            <span style={{ margin: "0 8px" }}>Page {page}/{totalPages}</span>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
          </div>
        </>
      )}
    </div>
  );
}

export default WeightList;
