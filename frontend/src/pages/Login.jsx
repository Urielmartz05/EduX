import "../styles/logIn.css";
import { useNavigate } from "react-router-dom";

function LogIn() {

  const navigate = useNavigate();

  return (
    <main className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>SchoolX</h1>
          <p>Sign in to your account</p>
        </div>

        <form className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="button"
            className="login-button"
            onClick={() => {navigate("/dashboard")}}
          >
            Log In
          </button>
        </form>
      </div>
    </main>
  );
}

export default LogIn;
