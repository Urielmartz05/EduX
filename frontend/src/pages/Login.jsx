import "../styles/logIn.css";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useState } from "react";

function getDashboardPath(roleName) {
  if (roleName === "teacher") return "/teacher/dashboard";
  if (roleName === "director") return "/director/dashboard";
  if (roleName === "admin") return "/admin/dashboard";
  return "/dashboard";
}

function LogIn() {

  const navigate = useNavigate();
  const { user, token, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user && token && localStorage.getItem("token")) {
    return (
      <Navigate
        to={getDashboardPath(user?.role?.role?.toLowerCase())}
        replace
      />
    );
  }

  async function loginUser(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const loggedUser = await login(email, password);
      const roleName = loggedUser?.role?.role?.toLowerCase();
      navigate(getDashboardPath(roleName), { replace: true });
    }
    catch (err) {
      console.error("Login failed:", err);
      setError(err.message || "Sign in failed");
    } finally {
      setLoading(false);
    }

  }

  return (
    <main className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="login-brand">
            <span className="login-brand-mark">X</span>
            <h1>
              School<span className="login-logo-accent">X</span>
            </h1>
          </div>
          <p>Sign in to your account</p>
        </div>

        <form className="login-form" onSubmit={loginUser}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Log In"}
          </button>
        </form>

        <div className="login-footer">
          <Link to="/" className="login-back-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default LogIn;
