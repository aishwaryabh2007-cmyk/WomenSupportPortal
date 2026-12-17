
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
      icon: "⚖️",
      color: "rights",
    },
    {
      title: "Government Schemes",
      description:
        "Explore government schemes and opportunities designed for women.",
      category: "Scheme",
      number: "02",
      icon: "✿",
      color: "schemes",
    },
    {
      title: "Helplines",
      description:
        "Find important contact numbers for assistance and emergency support.",
      category: "Helpline",
      number: "03",
      icon: "☎",
      color: "helplines",
    },
    {
      title: "Support Organizations",
      description:
        "Discover organizations offering legal guidance and support.",
      category: "Organization",
      number: "04",
      icon: "♡",
      color: "organizations",
    },
  ];

  return (
    <div className="home2-page">

      <nav className="home2-navbar">
        <Link to="/" className="home2-brand">
          <span className="home2-logo">W</span>
          <span>
            <strong>Women Support</strong>
            <small>AND AWARENESS PORTAL</small>
          </span>
        </Link>

        <div className="home2-nav-right">
          <Link to="/resources" className="home2-nav-link">
            Explore Resources
          </Link>

          <Link to="/admin/login" className="home2-admin-link">
            Admin Login →
          </Link>
        </div>
      </nav>

      <main>

        <section className="home2-hero">
          <div className="home2-hero-content">

            <span className="home2-hero-tag">
              ✨ EMPOWERMENT • AWARENESS • SUPPORT
            </span>

            <h1>
              Knowledge is the beginning
              <br />
              of <span>empowerment.</span>
            </h1>

            <p>
              A dedicated platform providing information about
              women's rights, government schemes, helplines and
              support organizations. Find the guidance and
              resources you need.
            </p>

            <div className="home2-hero-actions">
              <Link
                to="/resources"
                className="home2-primary-button"
              >
                Explore All Resources <span>→</span>
              </Link>
            </div>

            <div className="home2-hero-note">
              <span>♡</span>
              Knowledge. Support. A stronger tomorrow.
            </div>

          </div>

          <div className="home2-hero-art">
            <div className="home2-art-circle">
              <div className="home2-art-inner">
                <span className="home2-art-heart">♡</span>
                <strong>Her Voice.</strong>
                <strong>Her Rights.</strong>
                <strong>Her Future.</strong>
                <small>EMPOWER EVERY WOMAN</small>
              </div>
            </div>

            <div className="home2-floating-card home2-float-one">
              <span>✦</span> Awareness
            </div>

            <div className="home2-floating-card home2-float-two">
              <span>♡</span> Support
            </div>
          </div>
        </section>

        <section className="home2-category-section">

          <div className="home2-section-heading">
            <span>✦ OUR RESOURCES</span>
            <h2>Explore What We Offer</h2>
            <p>
              Everything you need to understand your rights,
              discover opportunities and find support.
            </p>
          </div>

          <div className="home2-category-grid">
            {categories.map((item) => (
              <div
                className={`home2-category-card ${item.color}`}
                key={item.category}
              >
                <div className="home2-card-top">
                  <span className="home2-card-icon">
                    {item.icon}
                  </span>

                  <span className="home2-card-number">
                    {item.number}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link
                  to={`/resources?category=${item.category}`}
                  className="home2-category-link"
                >
                  View Resources <span>→</span>
                </Link>
              </div>
            ))}
          </div>

        </section>

        <section className="home2-bottom-banner">
          <div>
            <span>TOGETHER, WE GROW STRONGER</span>
            <h2>Every woman deserves to know her rights.</h2>
            <p>
              Explore reliable information and discover the
              support available to you.
            </p>
          </div>

          <Link to="/resources" className="home2-banner-button">
            Discover Resources →
          </Link>
        </section>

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

export default Home;
