import "./Promo.css";
import { mobiled247 } from "../../assets";
import { useNavigate } from "react-router-dom";

const Promo = () => {
  const navigate = useNavigate();

  return (
    <div className="promo">
      <div className="promo-content">
        <div className="text-section">
         
          <h1>Performance Intelligence, Scouting And Reporting</h1>
          <p className="tagline">
            A practical analytics stack for modern sports organizations.
          </p>

          <p className="features">
            Give coaches, analysts, and leadership teams a shared view of player
            development, tactical performance, operational workflows, and audience
            insight with dashboards designed for daily use.
          </p>

          <div className="btns">
            <button
              className="store-btn"
              onClick={() => navigate("/productdescription")}
            >
              View Platform
            </button>
            <button
              className="store-btn"
              onClick={() => navigate("/contact")}
            >
              Book Demo
            </button>
          </div>
        </div>

        <div className="preview-section">
          <img
            src={mobiled247}
            alt="Analytics mobile preview"
            className="mobile-preview"
          />
        </div>
      </div>
    </div>
  );
};

export default Promo;
