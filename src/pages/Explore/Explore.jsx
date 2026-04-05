import { useState, useEffect } from "react";
import MealCard from "../../components/MealCard/MealCard";
import { meals } from "../../data/meals";
import "./Explore.css";

const categories = ["All", "Veg", "Non-Veg"];

const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="skeleton-img shimmer" />
    <div className="skeleton-body">
      <div className="skeleton-line shimmer" style={{ width: "70%" }} />
      <div className="skeleton-line shimmer" style={{ width: "40%" }} />
      <div className="skeleton-line shimmer" style={{ width: "55%" }} />
      <div className="skeleton-btn shimmer" />
    </div>
  </div>
);

const Explore = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (filter) => {
    setLoading(true);
    setActiveFilter(filter);
    setTimeout(() => setLoading(false), 600);
  };

  const filteredMeals = meals.filter((meal) => {
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Veg" && meal.category === "veg") ||
      (activeFilter === "Non-Veg" && meal.category === "non-veg");

    const matchesSearch =
      meal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meal.kitchen.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <main className="explore">
      <div className="explore-hero">
        <div className="explore-hero-bg" />
        <div className="explore-hero-content">
          <span className="section-badge">🍱 50+ Cloud Kitchens</span>
          <h1 className="explore-title">Explore Our Menu</h1>
          <p className="explore-subtitle">
            Filter, discover, and order — fresh meals from the best kitchens.
          </p>

          {/* Search */}
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search meals or kitchens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button className="search-clear" onClick={() => setSearchTerm("")}>
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="explore-body">
        {/* Filters */}
        <div className="filter-bar">
          <div className="filter-group">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
                onClick={() => handleFilterChange(cat)}
              >
                {cat === "Veg" && "🟢 "}
                {cat === "Non-Veg" && "🔴 "}
                {cat === "All" && "🍽️ "}
                {cat}
              </button>
            ))}
          </div>
          <span className="results-count">
            {loading ? "Loading..." : `${filteredMeals.length} meals found`}
          </span>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="meals-grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredMeals.length === 0 ? (
          <div className="no-results">
            <span className="no-results-icon">😕</span>
            <h3>No meals found</h3>
            <p>Try adjusting your search or filter.</p>
            <button
              className="btn-primary"
              style={{ marginTop: 12 }}
              onClick={() => {
                setSearchTerm("");
                setActiveFilter("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="meals-grid">
            {filteredMeals.map((meal, index) => (
              <div
                key={meal.id}
                style={{ animationDelay: `${index * 0.07}s` }}
              >
                <MealCard meal={meal} />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Explore;
