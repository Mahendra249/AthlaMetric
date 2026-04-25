import "./ProductPrice.css";

const ProductPrice = () => {
  return (
    <div className="pricing-container">
      <div className="pricing-flex-wrapper">
        <div className="sportbook-img">
          <img
            src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80"
            alt="Sports performance analytics"
          />
        </div>

        <div className="pricing-card pricing-basic">
          <div className="productprice-content">
            <h2 className="pricing-title">Performance Intelligence Stack</h2>
            <h4 className="pricing-cost">For teams and academies</h4>
            <span className="pricing-visitors">
              Build a shared analytics layer for coaches, analysts, and player
              development staff.
            </span>
            <ul className="pricing-features">
              <li className="feature-item">Player metrics and workload views</li>
              <li className="feature-item">Match and training reporting</li>
              <li className="feature-item">Role-based access for staff</li>
            </ul>
            <a href="/contact" target="_blank" rel="noopener noreferrer">
              <button className="pricing-button basic-button">
                Request Demo
              </button>
            </a>
          </div>
        </div>

        <div className="pricing-card pricing-pro">
          <div className="productprice-content">
            <h2 className="pricing-title">Scouting And Advisory Suite</h2>
            <h4 className="pricing-cost">For ambitious sports organizations</h4>
            <span className="pricing-visitors">
              Combine recruitment workflows, executive reporting, and strategic
              analytics support in one engagement.
            </span>
            <ul className="pricing-features">
              <li className="feature-item">Prospect comparison and grading</li>
              <li className="feature-item">Custom dashboards and exports</li>
              <li className="feature-item">Ongoing analytics consulting</li>
            </ul>
            <a href="/contact" target="_blank" rel="noopener noreferrer">
              <button className="pricing-button pro-button">
                Start Conversation
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPrice;
