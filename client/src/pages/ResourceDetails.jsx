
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

  const categoryIcons = {
    Rights: "⚖",
    Scheme: "✿",
    Helpline: "☎",
    Organization: "♡",
  };

  if (loading) {
    return (
      <div className="detail2-page">
        <div className="detail2-message">
          <span>♡</span>
          <p>Loading resource details...</p>
        </div>
      </div>
    );
  }

  if (error || !resource) {
    return (
      <div className="detail2-page">
        <div className="detail2-error-card">
          <span>♡</span>
          <h2>Resource Not Available</h2>
          <p>{error || "The requested resource could not be found."}</p>
          <Link to="/resources" className="detail2-back-button">
            ← Back to Resources
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detail2-page">

      <nav className="detail2-navbar">
        <Link to="/" className="home2-brand">
          <span className="home2-logo">W</span>
          <span>
            <strong>Women Support</strong>
            <small>AND AWARENESS PORTAL</small>
          </span>
        </Link>

        <Link to="/resources" className="detail2-nav-link">
          ← All Resources
        </Link>
      </nav>

      <header className="detail2-hero">
        <span>✦ RESOURCE INFORMATION ✦</span>
        <h1>Resource <strong>Details</strong></h1>
        <p>
          Important information, guidance and support in one place.
        </p>
      </header>

      <main className="detail2-content">

        <div className="detail2-breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/resources">Resources</Link>
          <span>›</span>
          <span>Details</span>
        </div>

        <article className="detail2-card">

          <div className="detail2-card-header">
            <div className={`detail2-icon detail2-${resource.category}`}>
              {categoryIcons[resource.category] || "♡"}
            </div>

            <span className={`detail2-category detail2-tag-${resource.category}`}>
              {categoryNames[resource.category] || resource.category}
            </span>
          </div>

          <h2>{resource.title}</h2>

          <div className="detail2-divider"></div>

          <section className="detail2-description">
            <span className="detail2-section-label">
              ABOUT THIS RESOURCE
            </span>
            <h3>Description</h3>
            <p>{resource.description}</p>
          </section>

          {(resource.contactNumber ||
            resource.websiteLink ||
            resource.dateAdded) && (
            <div className="detail2-info-grid">

              {resource.contactNumber && (
                <section className="detail2-info-box">
                  <span className="detail2-info-icon">☎</span>
                  <div>
                    <h3>Contact Number</h3>
                    <p>{resource.contactNumber}</p>
                  </div>
                </section>
              )}

              {resource.websiteLink && (
                <section className="detail2-info-box">
                  <span className="detail2-info-icon">↗</span>
                  <div>
                    <h3>Official Website</h3>
                    <a
                      href={resource.websiteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Official Website →
                    </a>
                  </div>
                </section>
              )}

              {resource.dateAdded && (
                <section className="detail2-info-box">
                  <span className="detail2-info-icon">▦</span>
                  <div>
                    <h3>Date Added</h3>
                    <p>
                      {new Date(resource.dateAdded).toLocaleDateString()}
                    </p>
                  </div>
                </section>
              )}

            </div>
          )}

          <div className="detail2-bottom">
            <p>Knowledge is the first step towards empowerment.</p>

            <Link to="/resources" className="detail2-back-button">
              ← Back to Resources
            </Link>
          </div>

        </article>

      </main>

      <footer className="home2-footer">
        <div>
          <strong>Women Support & Awareness Portal</strong>
          <span>Information • Awareness • Empowerment</span>
        </div>

        <Link to="/admin/login">Admin Login</Link>
      </footer>

    </div>
  );
}

export default ResourceDetails;
