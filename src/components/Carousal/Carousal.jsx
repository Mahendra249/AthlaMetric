import { useState, useEffect } from "react";
import "./Carousal.css";
import {
  carouselSlide1,
  carouselSlide2,
  carouselSlide3,
  carouselSlide4,
  carouselSlide5,
} from "../../assets";

const Carousal = () => {
  const [position, setPosition] = useState(1); // Default position

  const carousalSlides = [
    carouselSlide2,
    carouselSlide3,
    carouselSlide4,
    carouselSlide1,
    carouselSlide5,
  ];

  const totalItems = carousalSlides.length;

  // Function to move the carousel when an item is clicked
  const handleItemClick = (index) => {
    setPosition(index + 1);
  };

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prevPosition) => (prevPosition % totalItems) + 1);
    }, 4000);

    return () => clearInterval(interval);
  }, [totalItems]);

  return (
    <div className="carousal-body">
      <main id="carousel" style={{ "--position": position }}>
        {carousalSlides.map((item, index) => (
          <div
            key={index}
            className="carouselitem"
            onClick={() => handleItemClick(index)}
          >
            <img src={item} alt={`AthlaMetric platform slide ${index + 1}`} />
          </div>
        ))}
      </main>
    </div>
  );
};

export default Carousal;
