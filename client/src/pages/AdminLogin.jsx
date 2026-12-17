
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password");
      }

      localStorage.setItem("token", data.token);
      navigate("/admin/dashboard");

    } catch (err) {
      setError(err.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <nav className="login-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">W</span>
          Women Support Portal
        </Link>

        <Link to="/" className="login-home-link">
          ← Back to Home
        </Link>
      </nav>

      <main className="login-main">
        <div className="login-decoration">
          <span className="login-small-tag">ADMINISTRATION</span>

          <h1>
            Manage.
            <br />
            Support.
            <br />
            Empower.
          </h1>

          <p>
            Manage important resources and keep valuable information
            accessible through the Women Support and Awareness Portal.
          </p>
        </div>

        <div className="login-container">
          <div className="login-icon">W</div>

          <span className="login-welcome">WELCOME BACK</span>

          <h2>Admin Login</h2>

          <p className="login-description">
            Login to manage portal resources.
          </p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="login-error">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login to Dashboard →"}
            </button>
          </form>

          <p className="login-secure-text">
            Secure administrator access
          </p>
        </div>
      </main>

      <footer className="login-footer">
        Women Support & Awareness Portal
      </footer>
    </div>
  );
}

export default AdminLogin;
