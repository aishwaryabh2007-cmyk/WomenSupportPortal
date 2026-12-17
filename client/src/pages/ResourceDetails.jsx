
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "../App.css";

function ResourceDetails() {
  const { id } = useParams();

  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/resources/${id}`
        );

        if (!response.ok) {
          throw new Error("Resource not found");
        }

        const data = await response.json();
        setResource(data);
      } catch (err) {
        setError("Unable to load resource details.");
      } finally {
        setLoading(false);
      }
    };

    fetchResource();
  }, [id]);

  const categoryNames = {
    Rights: "Women's Rights",
    Scheme: "Government Schemes",
    Helpline: "Helplines",
    Organization: "Support Organizations",
  };

  if (loading) {
    return (
      <div className="details-page">
        <p className="details-message">Loading resource details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-page">
        <div className="details-error-card">
          <h2>Resource Not Available</h2>
          <p>{error}</p>
          <Link to="/resources" className="details-back-button">
            ← Back to Resources
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="details-page">
      <nav className="details-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">W</span>
          Women Support Portal
        </Link>

        <Link to="/resources" className="resources-home-link">
          ← All Resources
        </Link>
      </nav>

      <header className="details-hero">
        <span>RESOURCE INFORMATION</span>
        <h1>Resource Details</h1>
        <p>Important information, guidance and support in one place.</p>
      </header>

      <main className="details-content">
        <article className="details-card">
          <span className="details-category">
            {categoryNames[resource.category] || resource.category}
          </span>

          <h2>{resource.title}</h2>

          <div className="details-divider"></div>

          <section className="details-section">
            <h3>Description</h3>
            <p>{resource.description}</p>
          </section>

          {resource.contactNumber && (
            <section className="details-info-box">
              <h3>Contact Number</h3>
              <p>{resource.contactNumber}</p>
            </section>
          )}

          {resource.websiteLink && (
            <section className="details-info-box">
              <h3>Official Website</h3>
              <a
                href={resource.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Official Website →
              </a>
            </section>
          )}

          {resource.dateAdded && (
            <section className="details-info-box">
              <h3>Date Added</h3>
              <p>
                {new Date(resource.dateAdded).toLocaleDateString()}
              </p>
            </section>
          )}

          <Link to="/resources" className="details-back-button">
            ← Back to Resources
          </Link>
        </article>
      </main>

      <footer className="home-footer details-footer">
        <p>Women Support & Awareness Portal</p>
        <span>Information • Awareness • Empowerment</span>
        <Link to="/admin/login">Admin Login</Link>
      </footer>
    </div>
  );
}

export default ResourceDetails;
