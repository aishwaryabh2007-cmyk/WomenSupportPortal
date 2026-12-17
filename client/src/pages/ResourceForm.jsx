
import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import "../App.css";

function ResourceForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    title: "",
    category: "Rights",
    description: "",
    contactNumber: "",
    websiteLink: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }

    if (id) {
      fetchResource();
    }
  }, [id]);

  const fetchResource = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/resources/${id}`
      );

      const data = await response.json();

      if (response.ok) {
        setFormData({
          title: data.title,
          category: data.category,
          description: data.description,
          contactNumber: data.contactNumber || "",
          websiteLink: data.websiteLink || ""
        });
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Failed to load resource.");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        id
          ? `${import.meta.env.VITE_API_URL}/api/resources/${id}`
          : `${import.meta.env.VITE_API_URL}/api/resources`,
        {
          method: id ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(
          id
            ? "Resource updated successfully!"
            : "Resource added successfully!"
        );

        navigate("/admin/dashboard");
      } else {
        setError(data.message || "Unable to save resource.");
      }
    } catch (err) {
      setError("Failed to connect to server.");
    }
  };

  return (
    <div className="resource-form-page">

      <nav className="form-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">W</span>
          Women Support Portal
        </Link>

        <Link to="/admin/dashboard" className="form-back-link">
          ← Back to Dashboard
        </Link>
      </nav>

      <main className="resource-form-main">

        <div className="resource-form-heading">
          <span>RESOURCE MANAGEMENT</span>

          <h1>{id ? "Edit Resource" : "Add New Resource"}</h1>

          <p>
            {id
              ? "Update the resource information below."
              : "Add important information to the Women Support Portal."}
          </p>
        </div>

        <div className="resource-form-card">

          <div className="form-card-heading">
            <h2>Resource Information</h2>
            <p>Fields marked with * are required.</p>
          </div>

          {error && <p className="form-error">{error}</p>}

          <form onSubmit={handleSubmit}>

            <div className="form-field">
              <label>Resource Title *</label>
              <input
                type="text"
                name="title"
                placeholder="Enter resource title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="Rights">Women's Rights</option>
                <option value="Scheme">Government Schemes</option>
                <option value="Helpline">Helplines</option>
                <option value="Organization">Support Organizations</option>
              </select>
            </div>

            <div className="form-field">
              <label>Description *</label>
              <textarea
                name="description"
                placeholder="Enter detailed resource information..."
                value={formData.description}
                onChange={handleChange}
                minLength="20"
                rows="6"
                required
              />
            </div>

            <div className="form-field">
              <label>Contact Number</label>
              <input
                type="text"
                name="contactNumber"
                placeholder="Enter contact number"
                value={formData.contactNumber}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Official Website Link</label>
              <input
                type="url"
                name="websiteLink"
                placeholder="https://example.com"
                value={formData.websiteLink}
                onChange={handleChange}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="form-save-button">
                {id ? "Update Resource" : "Add Resource"}
              </button>

              <button
                type="button"
                className="form-cancel-button"
                onClick={() => navigate("/admin/dashboard")}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>

      </main>

      <footer className="dashboard-footer">
        Women Support & Awareness Portal
      </footer>

    </div>
  );
}

export default ResourceForm;
