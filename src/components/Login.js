import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    onLogin(email.trim(), pass);
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6, textAlign: "center" }}>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <br />
        <input placeholder="Password" type="password" value={pass} onChange={(e) => setPass(e.target.value)} />
        <br />
        <button type="submit">Login</button>
      </form>
      <button style={{ marginTop: 10 }} onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default Login;
