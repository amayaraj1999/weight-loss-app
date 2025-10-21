import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Home from "./components/Home";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import AddWeight from "./components/AddWeight";
import WeightList from "./components/WeightList";
import WeightLoss from "./components/WeightLoss";

function App() {
  const [users, setUsers] = useState(() => {
    try {
      const s = localStorage.getItem("wl_users");
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });

  const [currentUserEmail, setCurrentUserEmail] = useState(() => {
    return localStorage.getItem("wl_current") || "";
  });

  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("wl_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUserEmail) localStorage.setItem("wl_current", currentUserEmail);
    else localStorage.removeItem("wl_current");
  }, [currentUserEmail]);

  const findUser = (email) => users.find((u) => u.email === email);

  const handleSignup = (email, pass) => {
    if (!email || !pass) {
      alert("Enter all fields");
      return false;
    }
    if (findUser(email)) {
      alert("User already exists");
      return false;
    }
    const newUser = { email, pass, weights: [] };
    setUsers((prev) => [...prev, newUser]);
    alert("Signup successful! Please login.");
    navigate("/login");
    return true;
  };

  const handleLogin = (email, pass) => {
    const u = users.find((x) => x.email === email && x.pass === pass);
    if (!u) {
      alert("Invalid credentials");
      return false;
    }
    setCurrentUserEmail(email);
    navigate("/dashboard");
    return true;
  };

  const handleLogout = () => {
    setCurrentUserEmail("");
    navigate("/");
  };

  const updateUser = (updatedUser) => {
    setUsers((prev) => prev.map((u) => (u.email === updatedUser.email ? updatedUser : u)));
  };

  const currentUser = currentUserEmail ? findUser(currentUserEmail) : null;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1 style={{ textAlign: "center" }}>Weight Loss Management</h1>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/signup"
          element={
            currentUser ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Signup onSignup={handleSignup} />
            )
          }
        />
        <Route
          path="/login"
          element={
            currentUser ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            currentUser ? (
              <>
                <Navbar email={currentUser.email} onLogout={handleLogout} />
                <AddWeight user={currentUser} updateUser={updateUser} />
                <WeightList user={currentUser} updateUser={updateUser} />
                <WeightLoss user={currentUser} />
              </>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
