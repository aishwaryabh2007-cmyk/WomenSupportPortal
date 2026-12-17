
import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../App.css";

function Resources() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const selectedCategory = searchParams.get("category") || "";
    setCategory(selectedCategory);
  }, [searchParams]);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/resources`
        );

        if (!response.ok) {
          throw new Error("Unable to load resources");
        }

        const data = await response.json();
        setResources(data.resources);
      } catch (err) {
        setError("Resources are not available right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = resource.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "" || resource.category === category;

    return matchesSearch && matchesCategory;
  });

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

  return (
    <div className="res2-page">

      <nav className="res2-navbar">
        <Link to="/" className="home2-brand">
          <span className="home2-logo">W</span>
          <span>
            <strong>Women Support</strong>
            <small>AND AWARENESS PORTAL</small>
          </span>
        </Link>

        <div className="res2-nav-actions">
          <Link to="/" className="res2-back-link">
            ← Back to Home
          </Link>

          <Link to="/admin/login" className="home2-admin-link">
            Admin Login →
          </Link>
        </div>
      </nav>

      <header className="res2-hero">
        <span className="res2-hero-tag">
          ✨ INFORMATION • GUIDANCE • SUPPORT
        </span>

        <h1>
          Explore Our <span>Resources</span>
        </h1>

        <p>
          Discover reliable information about women's rights,
          government schemes, helplines and organizations
          offering support.
        </p>

        <div className="res2-hero-decoration">♡</div>
      </header>

      <main className="res2-content">

        <section className="res2-search-section">

          <div className="res2-section-heading">
            <div>
              <span>FIND THE SUPPORT YOU NEED</span>
              <h2>Available Resources</h2>
              <p>
                Search and explore useful information by category.
              </p>
            </div>

            <div className="res2-total">
              <strong>{resources.length}</strong>
              <span>Total Resources</span>
            </div>
          </div>

          <div className="res2-filter-box">

            <div className="res2-search-input">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search resources by title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="res2-category-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Rights">Women's Rights</option>
              <option value="Scheme">Government Schemes</option>
              <option value="Helpline">Helplines</option>
              <option value="Organization">Support Organizations</option>
            </select>

          </div>

          <div className="res2-category-chips">
            {[
              { label: "All", value: "" },
              { label: "Women's Rights", value: "Rights" },
              { label: "Schemes", value: "Scheme" },
              { label: "Helplines", value: "Helpline" },
              { label: "Organizations", value: "Organization" },
            ].map((item) => (
              <button
                key={item.value || "all"}
                className={
                  category === item.value
                    ? "res2-chip res2-chip-active"
                    : "res2-chip"
                }
                onClick={() => setCategory(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {!loading && !error && (
            <p className="res2-result-count">
              Showing <strong>{filteredResources.length}</strong> of{" "}
              <strong>{resources.length}</strong> resources
            </p>
          )}

        </section>

        {loading ? (
          <p className="res2-message">Loading resources...</p>
        ) : error ? (
          <p className="res2-message">{error}</p>
        ) : filteredResources.length === 0 ? (
          <p className="res2-message">No resources found.</p>
        ) : (

          <div className="res2-grid">
            {filteredResources.map((resource) => (
              <article className="res2-card" key={resource._id}>

                <div className="res2-card-top">
                  <span className={`res2-resource-icon res2-${resource.category}`}>
                    {categoryIcons[resource.category] || "♡"}
                  </span>

                  <span className="res2-card-number">
                    RESOURCE
                  </span>
                </div>

                <span className={`res2-category-tag res2-tag-${resource.category}`}>
                  {categoryNames[resource.category] || resource.category}
                </span>

                <h3>{resource.title}</h3>

                <p>{resource.description}</p>

                <Link
                  to={`/resources/${resource._id}`}
                  className="res2-details-link"
                >
                  View Full Details <span>→</span>
                </Link>

              </article>
            ))}
          </div>

        )}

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

export default Resources;
