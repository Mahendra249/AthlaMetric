import "./CasinoBanner.css";

const CasinoBanner = () => {
  return (
    <div className="popup-container">
      <div className="popup-content">
        <div className="popup-info">
          <div className="backoverlay-casino"></div>
          <div className="onlycontent">
            <p className="popup-title">Performance Reporting</p>
            <h2 className="popup-subtitle">For coaches and analysts</h2>
            <div className="popup-rating">
              <span>Built for daily sports operations</span>
            </div>
            <div className="popup-price">
              <span className="old-price">$899</span>
              <span className="new-price">$299</span>
            </div>
            <p className="popup-description">
              Create post-match reports, training summaries, and player
              development views that help staff communicate faster and act with
              more confidence.
            </p>
            <button className="popup-buy-btn">Learn More</button>
          </div>
        </div>

        <div className="popup-info">
          <div className="backoverlay-casino"></div>
          <div className="onlycontent">
            <p className="popup-title">Scouting Intelligence</p>
            <h2 className="popup-subtitle">For recruitment teams</h2>
            <div className="popup-rating">
              <span>Shorten decision cycles</span>
            </div>
            <div className="popup-price">
              <span className="old-price">$1199</span>
              <span className="new-price">$399</span>
            </div>
            <p className="popup-description">
              Structure player comparisons, role-based assessments, and
              recruitment notes in one workflow built for clubs and academies.
            </p>
            <button className="popup-buy-btn">Explore Workflow</button>
          </div>
        </div>

        <div className="popup-info">
          <div className="backoverlay-casino"></div>
          <div className="onlycontent">
            <p className="popup-title">Advisory Support</p>
            <h2 className="popup-subtitle">For ambitious sports brands</h2>
            <div className="popup-rating">
              <span>Flexible project and retainer models</span>
            </div>
            <div className="popup-price">
              <span className="old-price">$1499</span>
              <span className="new-price">$699</span>
            </div>
            <p className="popup-description">
              Combine reporting design, dashboard planning, and analytics
              strategy support in a delivery model tailored to your organization.
            </p>
            <button className="popup-buy-btn">Talk To Us</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CasinoBanner;
