import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearToken, getToken } from "../utils/auth";

export const Navbar = () => {
  const navigate = useNavigate();
  const isAuthed = !!getToken();

  function logout() {
    clearToken();
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-light bg-light border-bottom">
      <div className="container">
        <Link className="navbar-brand" to="/">Auth App</Link>

        <div className="d-flex gap-2">
          <Link className="btn btn-outline-primary btn-sm" to="/signup">Signup</Link>
          <Link className="btn btn-outline-success btn-sm" to="/login">Login</Link>
          <Link className="btn btn-outline-dark btn-sm" to="/private">Private</Link>

          {isAuthed && (
            <button className="btn btn-danger btn-sm" onClick={logout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
