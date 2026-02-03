import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { setToken } from "../utils/auth";

const API_BASE = import.meta.env.VITE_BACKEND_URL;

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const resp = await fetch(`${API_BASE}/api/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await resp.json().catch(() => ({}));

    if (!resp.ok) {
      setError(data.msg || "Login failed");
      return;
    }

    setToken(data.access_token);
    navigate("/private");
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 520 }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            className="form-control"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <button className="btn btn-success w-100" type="submit">
          Login
        </button>
      </form>

      <div className="mt-3 text-center">
        New here? <Link to="/signup">Create an account</Link>
      </div>
    </div>
  );
}
