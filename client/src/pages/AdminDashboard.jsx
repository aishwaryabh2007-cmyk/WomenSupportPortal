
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
    <div className="dashboard-page">

      <nav className="dashboard-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">W</span>
          Women Support Portal
        </Link>

        <button
          className="dashboard-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      <main className="dashboard-main">

        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-tag">
              ADMINISTRATION PANEL
            </span>

            <h1>Admin Dashboard</h1>

            <p>
              Manage and organize Women Support Portal resources.
            </p>
          </div>

          <Link
            to="/admin/resource/add"
            className="dashboard-add-button"
          >
            + Add New Resource
          </Link>
        </section>

        <section className="dashboard-stats">
          <div className="dashboard-stat-card">
            <span>Total Resources</span>
            <h2>{resources.length}</h2>
            <p>Available portal resources</p>
          </div>

          {categories.map((category) => (
            <div className="dashboard-stat-card" key={category}>
              <span>{category}</span>
              <h2>
                {resources.filter(
                  (resource) => resource.category === category
                ).length}
              </h2>
              <p>Resources available</p>
            </div>
          ))}
        </section>

        <section className="dashboard-table-section">
          <div className="dashboard-table-heading">
            <div>
              <h2>Manage Resources</h2>
              <p>View, edit and delete portal resources.</p>
            </div>

            <span className="dashboard-resource-count">
              {resources.length} Resources
            </span>
          </div>

          {error && (
            <p className="dashboard-error">{error}</p>
          )}

          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Resource Title</th>
                  <th>Category</th>
                  <th>Contact Number</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {resources.length > 0 ? (
                  resources.map((resource) => (
                    <tr key={resource._id}>
                      <td className="dashboard-resource-title">
                        {resource.title}
                      </td>

                      <td>
                        <span className="dashboard-category">
                          {resource.category}
                        </span>
                      </td>

                      <td>
                        {resource.contactNumber || "N/A"}
                      </td>

                      <td className="dashboard-actions">
                        <Link
                          to={`/admin/resource/edit/${resource._id}`}
                          className="dashboard-edit-button"
                        >
                          Edit
                        </Link>

                        <button
                          className="dashboard-delete-button"
                          onClick={() => deleteResource(resource._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="dashboard-empty">
                      No resources available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

      </main>

      <footer className="dashboard-footer">
        Women Support & Awareness Portal
      </footer>

    </div>
  );
}

export default AdminDashboard;
