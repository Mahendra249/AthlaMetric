import "./ProductDesc.css";
import { productpageback1, productpageback2 } from "../../assets";
import { useNavigate } from "react-router-dom";

const coreFeatures = [
  {
    title: "Performance Intelligence",
    description:
      "Bring training loads, player output, and match trends into one view that coaches and analysts can use immediately.",
  },
  {
    title: "Scouting Workflows",
    description:
      "Create structured evaluations, compare prospects, and organize recruitment notes around the metrics that matter most.",
  },
  {
    title: "Reporting Automation",
    description:
      "Reduce manual reporting time with reusable templates, executive summaries, and role-specific dashboard views.",
  },
];

const ProductDesc = () => {
  const navigate = useNavigate();

  return (
    <div className="project-landing-container">
      <section className="project-details-section">
        <div className="project-content-wrapper">
          <h4 className="project-section-label">ATHLAMETRIC PLATFORM</h4>
          <h2 className="project-section-title">
            A Unified Analytics Workspace For Coaches, Analysts, And Leaders
          </h2>
          <ul className="project-feature-list">
            <li>Track player development, tactical patterns, and match output</li>
            <li>Deliver clear reports for coaches, management, and media teams</li>
            <li>Customize workflows around your club, academy, or sports brand</li>
          </ul>
          <div className="project-button-group">
            <button
              className="project-secondary-btn"
              onClick={() => navigate("/products")}
            >
              View Solutions
            </button>
            <button
              className="project-primary-btn"
              onClick={() => navigate("/contact")}
            >
              Request A Demo
            </button>
          </div>
        </div>
        <div className="project-image-box">
          <img src={productpageback1} alt="Sports analytics workspace" />
        </div>
      </section>

      <section className="project-features-section">
        <h4 className="project-section-label">CORE FEATURES</h4>
        <h2 className="project-section-title">
          Fast, Flexible, And Ready For Real Sports Operations
        </h2>
        <div className="project-features-wrapper">
          {coreFeatures.map((feature, index) => (
            <div className="project-feature-box" key={index}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="project-benefit-section">
        <div className="project-content-wrapper">
          <h4 className="project-section-label">WHY ATHLAMETRIC?</h4>
          <h2 className="project-section-title">
            Analytics Built Around Your Team, Workflow, And Goals
          </h2>
          <p>
            Whether you are improving coaching communication, upgrading scouting,
            or building a data product for a sports audience, AthlaMetric creates
            practical systems that translate data into action without slowing your
            staff down.
          </p>
        </div>
        <div className="project-image-box">
          <img src={productpageback2} alt="Sports reporting system" />
        </div>
      </section>
    </div>
  );
};

export default ProductDesc;
