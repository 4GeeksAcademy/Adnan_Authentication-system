import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearToken, getToken, fetchWithAuth } from "../utils/auth";

const API_BASE = import.meta.env.VITE_BACKEND_URL;

export default function Private() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    (async () => {
      const resp = await fetchWithAuth(`${API_BASE}/api/private`, { method: "GET" });
      const data = await resp.json().catch(() => ({}));

      if (!resp.ok) {
        clearToken();
        navigate("/login", { replace: true });
        return;
      }

      setUser(data.user);
      setLoading(false);
    })();
  }, [navigate]);

  if (loading) return <div className="container mt-4">Validating session...</div>;

  return (
    <div className="container mt-4">
      <h2>Private Dashboard</h2>
      <div className="alert alert-info">
        ✅ Authenticated
        {user?.email && (
          <div className="mt-2">
            <b>Email:</b> {user.email}
          </div>
        )}
      </div>
    </div>
  );
}
