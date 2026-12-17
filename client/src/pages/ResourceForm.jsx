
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
    <div className="form2-page">

      <nav className="form2-navbar">
        <Link to="/" className="form2-brand">
          <span className="form2-brand-icon">W</span>
          <span>Women Support Portal</span>
        </Link>

        <Link to="/admin/dashboard" className="form2-back-link">
          ← Back to Dashboard
        </Link>
      </nav>

      <main className="form2-main">

        <div className="form2-heading">
          <span className="form2-eyebrow">
            RESOURCE MANAGEMENT
          </span>

          <h1>
            {id ? "Edit Resource" : "Add New Resource"}
          </h1>

          <p>
            {id
              ? "Keep important information accurate and up to date."
              : "Share useful information and support resources with women."}
          </p>
        </div>

        <div className="form2-layout">

          <aside className="form2-info-panel">
            <div className="form2-info-icon">✦</div>

            <h2>
              Every resource can make a difference.
            </h2>

            <p>
              Help visitors discover important rights,
              government schemes, helplines and support
              organizations.
            </p>

            <div className="form2-info-divider"></div>

            <div className="form2-info-point">
              <span>01</span>
              <p>Provide a clear resource title.</p>
            </div>

            <div className="form2-info-point">
              <span>02</span>
              <p>Choose the correct category.</p>
            </div>

            <div className="form2-info-point">
              <span>03</span>
              <p>Include accurate information.</p>
            </div>
          </aside>

          <section className="form2-card">

            <div className="form2-card-heading">
              <div>
                <span className="form2-card-label">
                  RESOURCE DETAILS
                </span>
                <h2>Resource Information</h2>
                <p>Fields marked with * are required.</p>
              </div>

              <span className="form2-card-icon">✎</span>
            </div>

            {error && (
              <p className="form2-error">{error}</p>
            )}

            <form onSubmit={handleSubmit}>

              <div className="form2-field">
                <label htmlFor="title">Resource Title *</label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  placeholder="Enter resource title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form2-field">
                <label htmlFor="category">Category *</label>
                <select
                  id="category"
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

              <div className="form2-field">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Enter detailed resource information..."
                  value={formData.description}
                  onChange={handleChange}
                  minLength="20"
                  rows="6"
                  required
                />
                <span className="form2-hint">
                  Provide at least 20 characters of information.
                </span>
              </div>

              <div className="form2-field">
                <label htmlFor="contactNumber">Contact Number</label>
                <input
                  id="contactNumber"
                  type="text"
                  name="contactNumber"
                  placeholder="Enter contact number"
                  value={formData.contactNumber}
                  onChange={handleChange}
                />
              </div>

              <div className="form2-field">
                <label htmlFor="websiteLink">Official Website Link</label>
                <input
                  id="websiteLink"
                  type="url"
                  name="websiteLink"
                  placeholder="https://example.com"
                  value={formData.websiteLink}
                  onChange={handleChange}
                />
              </div>

              <div className="form2-actions">
                <button type="submit" className="form2-save-button">
                  {id ? "Update Resource" : "Add Resource"}
                  <span>→</span>
                </button>

                <button
                  type="button"
                  className="form2-cancel-button"
                  onClick={() => navigate("/admin/dashboard")}
                >
                  Cancel
                </button>
              </div>

            </form>
          </section>

        </div>
      </main>

      <footer className="form2-footer">
        Women Support & Awareness Portal
      </footer>

    </div>
  );
}

export default ResourceForm;
