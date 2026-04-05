import { Link } from "react-router-dom";
import "./About.css";

const targetUsers = [
  {
    icon: "🎓",
    title: "Students",
    desc: "Budget-friendly, filling meals that keep you fuelled through long study sessions and campus life.",
    color: "#3b82f6",
  },
  {
    icon: "💼",
    title: "Working Professionals",
    desc: "Quick, nutritious lunch and dinner options delivered right to your office or home — no hassle whatsoever.",
    color: "#ff6b00",
  },
  {
    icon: "🥦",
    title: "Health-Conscious Individuals",
    desc: "Curated healthy menus with calorie info, fresh ingredients, and clean cooking from trusted kitchens.",
    color: "#22c55e",
  },
];

const kitchens = [
  { name: "Spice Garden", cuisine: "Indian", emoji: "🌶️" },
  { name: "Green Bowl", cuisine: "Healthy", emoji: "🥗" },
  { name: "Ocean Bites", cuisine: "Seafood", emoji: "🐟" },
  { name: "Urban Bites", cuisine: "Fast Food", emoji: "🍔" },
  { name: "Pasta Primo", cuisine: "Italian", emoji: "🍝" },
  { name: "Biryani House", cuisine: "Mughlai", emoji: "🍛" },
];

const About = () => {
  return (
    <main className="about">
      {/* ── HERO ── */}
      <section className="about-hero">
        <div className="about-hero-bg" />
        <div className="about-hero-content">
          <span className="section-badge">🌟 Our Story</span>
          <h1 className="about-title">
            One Platform.
            <span className="about-title-accent"> Infinite Flavors.</span>
          </h1>
          <p className="about-desc">
            MealHub is an online platform that connects multiple cloud kitchens
            into one seamless app, offering variety, convenience, and
            affordability — so you always find something you love.
          </p>
          <Link to="/explore" className="btn-primary">
            🍱 Start Exploring
          </Link>
        </div>
      </section>

      {/* ── MISSION & VALUES ── */}
      <section className="values-section">
        <div className="section-container">
          <div className="values-grid">
            <div className="values-text">
              <span className="section-badge">Our Mission</span>
              <h2 className="section-title" style={{ textAlign: "left", margin: "16px 0 16px" }}>
                Making Great Food Accessible to Everyone
              </h2>
              <p className="values-desc">
                We believe that good food shouldn't be a luxury. MealHub was
                born from a simple idea — that everyone deserves access to
                delicious, fresh, and affordable meals without stepping out.
              </p>
              <p className="values-desc">
                By partnering with local cloud kitchens, we help them reach
                more customers, while giving you an unmatched variety to choose
                from — all through one app.
              </p>
              <div className="values-chips">
                <span className="chip">🏆 Quality First</span>
                <span className="chip">🌱 Sustainable</span>
                <span className="chip">❤️ Community-Driven</span>
                <span className="chip">🔒 Safe & Hygienic</span>
              </div>
            </div>
            <div className="values-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"
                alt="Our Kitchen Partners"
                className="values-img"
              />
              <div className="values-img-badge">
                <span className="vib-number">50+</span>
                <span>Partner Kitchens</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TARGET USERS ── */}
      <section className="target-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Who We Serve</span>
            <h2 className="section-title">Built for Every Lifestyle</h2>
            <p className="section-sub">
              Whether you're a student on a budget or a professional short on
              time, MealHub has got you covered.
            </p>
          </div>
          <div className="target-grid">
            {targetUsers.map((user) => (
              <div className="target-card" key={user.title}>
                <div
                  className="target-icon"
                  style={{ background: `${user.color}18`, color: user.color }}
                >
                  {user.icon}
                </div>
                <h3 className="target-title">{user.title}</h3>
                <p className="target-desc">{user.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNER KITCHENS ── */}
      <section className="kitchens-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-badge">Our Partners</span>
            <h2 className="section-title">Meet Our Cloud Kitchens</h2>
          </div>
          <div className="kitchens-grid">
            {kitchens.map((k) => (
              <div className="kitchen-card" key={k.name}>
                <span className="kitchen-emoji">{k.emoji}</span>
                <h4 className="kitchen-name">{k.name}</h4>
                <span className="kitchen-cuisine">{k.cuisine}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <div className="section-container">
          <div className="about-cta-card">
            <h2>Ready to Taste the Difference?</h2>
            <p>Join 10,000+ happy customers already ordering on MealHub.</p>
            <Link to="/explore" className="btn-primary">
              Order Your First Meal →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
