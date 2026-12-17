
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

function AdminDashboard() {
  const [resources, setResources] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }

    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/resources`
      );

      const data = await response.json();

      if (response.ok) {
        setResources(data.resources);
        setError("");
      } else {
        setError("Unable to load resources.");
      }
    } catch (err) {
      setError("Failed to connect to server.");
    }
  };

  const deleteResource = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this resource?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/resources/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Resource deleted successfully!");
        fetchResources();
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Failed to delete resource.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  const categories = [
    "Rights",
    "Scheme",
    "Helpline",
    "Organization"
  ];

  return (
    <div className="ad2-page">

      <aside className="ad2-sidebar">
        <Link to="/" className="ad2-brand">
          <span className="ad2-brand-icon">W</span>
          <span>
            <strong>Women Support</strong>
            <small>AND AWARENESS PORTAL</small>
          </span>
        </Link>

        <div className="ad2-side-label">MAIN MENU</div>

        <div className="ad2-nav-item ad2-nav-active">
          <span>▦</span> Dashboard
        </div>

        <Link to="/" className="ad2-nav-item">
          <span>⌂</span> Visit Website
        </Link>

        <div className="ad2-sidebar-bottom">
          <div className="ad2-admin-profile">
            <div className="ad2-avatar">A</div>
            <div>
              <strong>Portal Admin</strong>
              <small>Administrator</small>
            </div>
          </div>

          <button
            className="ad2-logout"
            onClick={handleLogout}
          >
            ↪ &nbsp; Logout
          </button>
        </div>
      </aside>

      <main className="ad2-main">

        <header className="ad2-topbar">
          <div>
            <span className="ad2-breadcrumb">
              HOME / ADMINISTRATION
            </span>
            <h1>Dashboard Overview</h1>
          </div>

          <div className="ad2-topbar-right">
            <span className="ad2-status">
              <span></span> System Active
            </span>
          </div>
        </header>

        <section className="ad2-welcome">
          <div>
            <span className="ad2-welcome-tag">
              ✨ ADMIN CONTROL CENTER
            </span>
            <h2>Welcome Back, Admin!</h2>
            <p>
              Manage resources and make important support
              information accessible to women.
            </p>
          </div>

          <Link
            to="/admin/resource/add"
            className="ad2-add-button"
          >
            + Add New Resource
          </Link>
        </section>

        <section className="ad2-stats-grid">

          <div className="ad2-stat-card ad2-stat-purple">
            <div className="ad2-stat-top">
              <span>Total Resources</span>
              <span className="ad2-stat-icon">▤</span>
            </div>
            <h2>{resources.length}</h2>
            <p>All available resources</p>
          </div>

          {categories.map((category, index) => (
            <div
              className={`ad2-stat-card ad2-stat-${index}`}
              key={category}
            >
              <div className="ad2-stat-top">
                <span>{category}</span>
                <span className="ad2-stat-icon">
                  {["♡", "✿", "☎", "✧"][index]}
                </span>
              </div>

              <h2>
                {resources.filter(
                  (resource) => resource.category === category
                ).length}
              </h2>

              <p>Available resources</p>
            </div>
          ))}

        </section>

        <section className="ad2-resource-section">

          <div className="ad2-section-heading">
            <div>
              <span className="ad2-section-tag">
                RESOURCE MANAGEMENT
              </span>
              <h2>Manage Resources</h2>
              <p>
                Organize, update and maintain portal information.
              </p>
            </div>

            <span className="ad2-count">
              {resources.length} TOTAL
            </span>
          </div>

          {error && (
            <p className="dashboard-error">{error}</p>
          )}

          <div className="ad2-table-container">
            <table className="ad2-table">
              <thead>
                <tr>
                  <th>RESOURCE TITLE</th>
                  <th>CATEGORY</th>
                  <th>CONTACT NUMBER</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {resources.length > 0 ? (
                  resources.map((resource) => (
                    <tr key={resource._id}>
                      <td className="ad2-title-cell">
                        {resource.title}
                      </td>

                      <td>
                        <span className="ad2-category">
                          {resource.category}
                        </span>
                      </td>

                      <td className="ad2-contact">
                        {resource.contactNumber || "N/A"}
                      </td>

                      <td>
                        <div className="ad2-actions">
                          <Link
                            to={`/admin/resource/edit/${resource._id}`}
                            className="ad2-edit"
                          >
                            Edit
                          </Link>

                          <button
                            className="ad2-delete"
                            onClick={() =>
                              deleteResource(resource._id)
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="ad2-empty">
                      No resources available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        <footer className="ad2-footer">
          Women Support & Awareness Portal
          <span>Empowering Women • Creating Awareness</span>
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboard;
