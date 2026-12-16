
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  const categories = [
    {
      title: "Women's Rights",
      description:
        "Learn about legal rights, equality and protection available to women.",
      category: "Rights",
      number: "01",
    },
    {
      title: "Government Schemes",
      description:
        "Explore government schemes and opportunities designed for women.",
      category: "Scheme",
      number: "02",
    },
    {
      title: "Helplines",
      description:
        "Find important contact numbers for assistance and emergency support.",
      category: "Helpline",
      number: "03",
    },
    {
      title: "Support Organizations",
      description:
        "Discover organizations offering legal guidance and support.",
      category: "Organization",
      number: "04",
    },
  ];

  return (
    <div className="home-container">
      <nav className="home-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-icon">W</span>
          <span>Women Support Portal</span>
        </Link>

        <Link to="/resources" className="nav-resource-button">
          Explore Resources →
        </Link>
      </nav>

      <main className="home-content">
        <section className="home-hero">
          <span className="hero-tag">
            EMPOWERMENT • AWARENESS • SUPPORT
          </span>

          <h1>
            Knowledge is the beginning
            <br />
            of <span>empowerment.</span>
          </h1>

          <p>
            A dedicated platform providing information about women's
            rights, government schemes, helplines and support
            organizations. Find the guidance and resources you need.
          </p>

          <div className="hero-actions">
            <Link to="/resources" className="primary-home-button">
              Explore All Resources →
            </Link>
          </div>
        </section>

        <section className="category-section">
          <div className="section-heading">
            <span>OUR RESOURCES</span>
            <h2>Explore Categories</h2>
            <p>
              Find useful information and support through these
              four categories.
            </p>
          </div>

          <div className="category-container">
            {categories.map((item) => (
              <div className="category-card" key={item.category}>
                <span className="category-number">{item.number}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link
                  to={`/resources?category=${item.category}`}
                  className="category-link"
                >
                  View Resources →
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>Women Support & Awareness Portal</p>
        <span>Information • Awareness • Empowerment</span>
        <Link to="/admin/login">Admin Login</Link>
      </footer>
    </div>
  );
}

export default Home;
