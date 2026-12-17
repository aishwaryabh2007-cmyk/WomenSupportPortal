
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
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/resources`);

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

  return (
    <div className="resources-page">
      <nav className="resources-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">W</span>
          Women Support Portal
        </Link>

        <Link to="/" className="resources-home-link">
          ← Back to Home
        </Link>
      </nav>

      <header className="resources-hero">
        <span>INFORMATION • GUIDANCE • SUPPORT</span>
        <h1>Explore Our Resources</h1>
        <p>
          Find information about women's rights, government schemes,
          helplines and organizations offering support.
        </p>
      </header>

      <main className="resources-content">
        <section className="resources-search-section">
          <div className="resources-section-heading">
            <h2>Available Resources</h2>
            <p>Search and explore information by category.</p>
          </div>

          <div className="resource-filters">
            <input
              type="text"
              placeholder="Search resources by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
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

          {!loading && !error && (
            <p className="resource-count">
              Showing {filteredResources.length} of {resources.length} resources
            </p>
          )}
        </section>

        {loading ? (
          <p className="resource-message">Loading resources...</p>
        ) : error ? (
          <p className="resource-message">{error}</p>
        ) : filteredResources.length === 0 ? (
          <p className="resource-message">No resources found.</p>
        ) : (
          <div className="resource-list">
            {filteredResources.map((resource) => (
              <div className="resource-card" key={resource._id}>
                <span className="resource-category-tag">
                  {categoryNames[resource.category] || resource.category}
                </span>

                <h3>{resource.title}</h3>

                <p>{resource.description}</p>

                <Link
                  to={`/resources/${resource._id}`}
                  className="resource-details-link"
                >
                  View Full Details →
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="home-footer resources-footer">
        <p>Women Support & Awareness Portal</p>
        <span>Information • Awareness • Empowerment</span>
        <Link to="/admin/login">Admin Login</Link>
      </footer>
    </div>
  );
}

export default Resources;
