import React from "react";

function Navbar({ email, onLogout }) {
  return (
    <div style={{ background: "#f1f1f1", padding: 10, borderRadius: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <strong>Weight Loss App</strong>
      <div>
        <span style={{ marginRight: 10 }}>{email}</span>
        <button onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;
