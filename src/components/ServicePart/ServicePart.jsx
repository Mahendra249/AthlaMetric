import "./ServicePart.css";
import { useNavigate } from "react-router-dom";

const services = [
  { title: "Match Analysis Reporting", icon: "📊" },
  { title: "Scouting Intelligence", icon: "🎯" },
  { title: "Academy Progress Tracking", icon: "🏃" },
  { title: "Fan Engagement Insights", icon: "📣" },
  { title: "Custom Dashboard Builds", icon: "🧠" },
];

const ServicePart = () => {
  const navigate = useNavigate();

  return (
    <div className="services-container">
      <div className="services-background"></div>
      <div className="services-content">
        <h2 className="services-header">Applied Sports Analytics Services</h2>
        <p className="services-title">Our Services</p>
        <p className="services-description">
          AthlaMetric helps sports organizations move from raw data to useful
          action. We design <strong>performance dashboards</strong>,{" "}
          <strong>scouting workflows</strong>, <strong>reporting automation</strong>,
          and <strong>fan insight systems</strong> that fit how your team
          actually works.
        </p>
        <button
          className="services-button"
          onClick={() => navigate("/contact")}
        >
          Talk To Our Team
        </button>
      </div>
      <div className="services-list">
        {services.map((service, index) => (
          <div key={index} className="service-item">
            <div className="service-icon">{service.icon}</div>
            <div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-text"></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicePart;
