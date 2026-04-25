import { useState } from "react";
import { promoImage, promoImage2, promoImage3 } from "../../assets";
import "./NewCards.css";
import { useNavigate } from "react-router-dom";

const NewCards = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(null);

  const handleTouch = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  const images = [promoImage, promoImage3, promoImage2];

  return (
    <div className="New-promo-card">
      {images.map((img, i) => (
        <img
          key={i}
          className={`imgpick ${activeIndex === i ? "active" : ""}`}
          src={img}
          height={600}
          width={300}
          alt={`promo-${i}`}
          onTouchStart={() => handleTouch(i)}
          onClick={() => navigate("/products")} // fallback for desktop click
        />
      ))}
    </div>
  );
};

export default NewCards;
