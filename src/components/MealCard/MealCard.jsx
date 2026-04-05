import { useState } from "react";
import "./MealCard.css";

const MealCard = ({ meal, showTag = true }) => {
  const [ordered, setOrdered] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleOrder = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOrdered(true);
      setTimeout(() => setOrdered(false), 2500);
    }, 900);
  };

  const stars = Math.round(meal.rating);

  return (
    <div className="meal-card">
      <div className="meal-card-img-wrap">
        <img
          src={meal.image}
          alt={meal.name}
          className="meal-card-img"
          loading="lazy"
        />
        {showTag && meal.tag && (
          <span className="meal-card-tag">{meal.tag}</span>
        )}
        <span className={`meal-badge ${meal.category}`}>
          {meal.category === "veg" ? "🟢" : "🔴"} {meal.category === "veg" ? "Veg" : "Non-Veg"}
        </span>
      </div>

      <div className="meal-card-body">
        <div className="meal-card-header">
          <h3 className="meal-card-name">{meal.name}</h3>
          <span className="meal-price">₹{meal.price}</span>
        </div>

        <p className="meal-kitchen">🏪 {meal.kitchen}</p>

        <div className="meal-meta">
          <span className="meal-rating">
            {"⭐".repeat(stars)} {meal.rating}
          </span>
          <span className="meal-time">⏱ {meal.time}</span>
        </div>

        <button
          className={`order-btn ${ordered ? "ordered" : ""} ${loading ? "loading" : ""}`}
          onClick={handleOrder}
          disabled={loading || ordered}
        >
          {loading ? (
            <span className="spinner"></span>
          ) : ordered ? (
            "✓ Order Placed!"
          ) : (
            "Order Now"
          )}
        </button>
      </div>
    </div>
  );
};

export default MealCard;
