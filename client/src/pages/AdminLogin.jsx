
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
    <div className="login2-page">

      <nav className="login2-navbar">
        <Link to="/" className="home2-brand">
          <span className="home2-logo">W</span>
          <span>
            <strong>Women Support</strong>
            <small>AND AWARENESS PORTAL</small>
          </span>
        </Link>

        <Link to="/" className="login2-home-link">
          ← Back to Home
        </Link>
      </nav>

      <main className="login2-main">

        <section className="login2-intro">
          <span className="login2-tag">
            ✦ ADMINISTRATION PORTAL
          </span>

          <h1>
            Manage.
            <br />
            Support.
            <br />
            <span>Empower.</span>
          </h1>

          <p>
            Welcome to the administration space of the Women
            Support and Awareness Portal. Manage important
            resources and help keep valuable information accessible.
          </p>

          <div className="login2-highlights">

            <div className="login2-highlight">
              <span>✦</span>
              <div>
                <strong>Manage Resources</strong>
                <small>Add, edit and organize information.</small>
              </div>
            </div>

            <div className="login2-highlight">
              <span>♡</span>
              <div>
                <strong>Support Awareness</strong>
                <small>Keep helpful information accessible.</small>
              </div>
            </div>

            <div className="login2-highlight">
              <span>✓</span>
              <div>
                <strong>Secure Access</strong>
                <small>Protected administrator dashboard.</small>
              </div>
            </div>

          </div>

          <div className="login2-decoration">♡</div>
        </section>

        <section className="login2-card">

          <div className="login2-card-icon">W</div>

          <span className="login2-welcome">
            WELCOME BACK
          </span>

          <h2>Admin Login</h2>

          <p className="login2-description">
            Sign in to access your dashboard.
          </p>

          <form onSubmit={handleLogin}>

            <label htmlFor="admin-email">Email Address</label>

            <input
              id="admin-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="admin-password">Password</label>

            <input
              id="admin-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="login2-error">{error}</p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login to Dashboard →"}
            </button>

          </form>

          <div className="login2-secure">
            <span>♢</span>
            Secure administrator access
          </div>

        </section>

      </main>

      <footer className="login2-footer">
        <strong>Women Support & Awareness Portal</strong>
        <span>Information • Awareness • Empowerment</span>
      </footer>

    </div>
  );
}

export default AdminLogin;
