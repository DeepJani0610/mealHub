import { Link } from "react-router-dom";
import MealCard from "../../components/MealCard/MealCard";
import { sampleMeals } from "../../data/meals";
import "./Home.css";

const features = [
  {
    icon: "🏪",
    title: "Variety of Kitchens",
    desc: "Choose from 50+ cloud kitchens serving cuisines from every corner of India and beyond.",
    color: "#ff6b00",
  },
  {
    icon: "🥗",
    title: "Healthy & Affordable",
    desc: "Nutritious meals crafted fresh daily — without burning a hole in your pocket.",
    color: "#22c55e",
  },
  {
    icon: "⚡",
    title: "Fast Delivery",
    desc: "Door-to-door delivery in under 30 minutes, tracked live on your phone.",
    color: "#3b82f6",
  },
];

const stats = [
  { value: "50+", label: "Cloud Kitchens" },
  { value: "200+", label: "Meal Options" },
  { value: "10k+", label: "Happy Customers" },
  { value: "4.8★", label: "Average Rating" },
];

const Home = () => {
  return (
    <main className="home">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-orb orb1" />
        <div className="hero-bg-orb orb2" />

        <div className="hero-content">
          <span className="hero-badge">🚀 Now live in 20+ cities</span>
          <h1 className="hero-title">
            One App.
            <span className="hero-title-gradient"> Many Kitchens.</span>
          </h1>
          <p className="hero-subtitle">
            Discover healthy, affordable, and region-specific meals from
            multiple cloud kitchens — all in one place.
          </p>
          <div className="hero-actions">
            <Link to="/explore" className="btn-primary">
              🍱 Explore Meals
            </Link>
            <a href="#sample-meals" className="btn-secondary">
              See What's Hot →
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80"
              alt="Delicious Food"
              className="hero-img"
            />
            <div className="hero-img-glow" />
          </div>
          <div className="hero-float-card card-pos-1">
            <span>🔥</span> <span>200+ meals</span>
          </div>
          <div className="hero-float-card card-pos-2">
            <span>⭐ 4.8</span> <span>avg rating</span>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="stats-bar">
        <div className="stats-container">
          {stats.map((s) => (
            <div className="stat-item" key={s.label}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Why MealHub?</span>
            <h2 className="section-title">Everything You Love About Food</h2>
            <p className="section-sub">
              We've brought the best kitchens together so you don't have to
              choose.
            </p>
          </div>

          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
                <div
                  className="feature-icon"
                  style={{ background: `${f.color}20`, color: f.color }}
                >
                  {f.icon}
                </div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SAMPLE MEALS ── */}
      <section className="sample-meals" id="sample-meals">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Trending Now</span>
            <h2 className="section-title">Today's Top Picks</h2>
            <p className="section-sub">
              Hand-picked meals loved by thousands of customers today.
            </p>
          </div>

          <div className="meals-grid">
            {sampleMeals.map((meal) => (
              <MealCard key={meal.id} meal={meal} />
            ))}
          </div>

          <div className="view-all-wrap">
            <Link to="/explore" className="btn-primary">
              View All Meals 🍽️
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <div className="section-container">
          <div className="cta-content">
            <h2>Hungry? We've Got You Covered.</h2>
            <p>Order in minutes. Eat in comfort. Live your best life.</p>
            <Link to="/explore" className="btn-primary">
              Start Ordering Now →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
