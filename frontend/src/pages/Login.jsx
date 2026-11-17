import "../styles/logIn.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useState } from "react";

function LogIn() {

  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loginUser(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const loggedUser = await login(email, password);
      const roleName = loggedUser?.role?.role?.toLowerCase();
      if (roleName === "teacher") {
        navigate("/teacher/dashboard");
      } else {
        navigate("/dashboard");
      }
    }
    catch (err) {
      console.error("Login failed:", err);
      setError(err.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }

  }

  return (
    <main className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>SchoolX</h1>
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

          {error && <p className="login-error" style={{ color: 'red', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</p>}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Log In"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default LogIn;
