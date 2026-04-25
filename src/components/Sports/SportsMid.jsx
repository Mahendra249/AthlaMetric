import "./SportsMid.css";
import { FaDatabase, FaCogs, FaChartLine, FaLock } from "react-icons/fa";
import { midsport } from "../../assets";

const SportsMid = () => {
  return (
    <div className="ai-solutions-container">
      <h4 className="sportsmid-subtitle">WHY CHOOSE ATHLAMETRIC?</h4>
      <p className="sportsmid-title">
        Built for real coaching, scouting, and reporting workflows
      </p>
      <div className=" mobile-sportimg">
        <img src={midsport} alt="Sports analytics dashboard" />
      </div>
      <div className="sportsmid-content">
        <div className="sportsmid-features">
          <div className="sportsmid-feature">
            <FaDatabase className="icon" />
            <h3>Structured Data</h3>
            <p>
              Organize player, match, and audience data in a way your team can
              actually use.
            </p>
          </div>
          <div className="sportsmid-feature">
            <FaChartLine className="icon" />
            <h3>Clear Analysis</h3>
            <p>
              Turn complex information into trends, comparisons, and reports
              that support better decisions.
            </p>
          </div>
        </div>
        <div className="phone-mockup">
          <img src={midsport} alt="Sports analytics dashboard" />
        </div>
        <div className="sportsmid-features">
          <div className="sportsmid-feature">
            <FaCogs className="icon" />
            <h3>Custom Workflows</h3>
            <p>
              Fit your dashboards and reports around your existing staff,
              schedule, and priorities.
            </p>
          </div>
          <div className="sportsmid-feature">
            <FaLock className="icon" />
            <h3>Reliable Delivery</h3>
            <p>
              Keep reporting secure, consistent, and accessible for the right
              people at the right time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportsMid;
