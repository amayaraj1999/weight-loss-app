import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup({ onSignup }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    if (!email || !pass || !confirm) {
      alert("Please fill all fields");
      return;
    }

    if (pass !== confirm) {
      alert("Passwords do not match");
      return;
    }

    const ok = onSignup(email.trim(), pass);
    if (ok) {
      setPass("");
      setConfirm("");
    }
  };

  return (
    <div className="card center">
      <h3>Signup</h3>
      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <br />
        <button type="submit">Signup</button>
      </form>
      <button style={{ marginTop: 10 }} onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default Signup;
