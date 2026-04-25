import React, { useEffect, useState } from "react";
import "./DealAnimation.css"; // Import the CSS file

const DealAnimation = () => {
  const [scaled, setScaled] = useState(false);

  useEffect(() => {
    setTimeout(() => setScaled(true), 100); // Trigger scale-in effect after mount
  }, []);

  return (
    <div className={`deal-container ${scaled ? "scale-in" : ""}`}>
      <h2 className="deal-text">Get your best deal</h2>
    </div>
  );
};

export default DealAnimation;
