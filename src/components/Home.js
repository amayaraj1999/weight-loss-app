import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", marginTop: 60 }}>
      <h2>Welcome to the Weight Loss Management Site</h2>
      <p>Track your daily weight, monitor progress, and stay healthy</p>
      <div style={{ marginTop: 20 }}>
        <button onClick={() => navigate("/login")} style={{ marginRight: 10 }}>Login</button>
        <button onClick={() => navigate("/signup")}>Signup</button>
      </div>
    </div>
  );
}

export default Home;
