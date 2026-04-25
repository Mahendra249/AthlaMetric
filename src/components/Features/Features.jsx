import { useNavigate } from "react-router-dom";
import { feature1, feature2, feature3 } from "../../assets";
import "./Features.css";

const featureData = [
  {
    id: 1,
    title: (
      <>
        <span>Performance</span> <br /> Intelligence <span>Systems</span>
      </>
    ),
    description: (
      <>
        Track athlete output, match trends, and coaching insights with{" "}
        <strong>custom dashboards</strong>, clear reporting workflows, and{" "}
        <strong>decision-ready visuals</strong> built for real sports
        operations.
      </>
    ),
    image: feature1,
    figcaption: "Performance Intelligence",
    layout: "left",
  },
  {
    id: 3,
    title: (
      <>
        <span>Scouting</span> & Recruitment <br /> <span>Workflows</span>
      </>
    ),
    description: (
      <>
        Shorten decision cycles with <strong>player comparison tools</strong>,{" "}
        <strong>role-based evaluations</strong>, and structured scouting views
        that help clubs and academies move faster with confidence.
      </>
    ),
    image: feature2,
    layout: "right",
    shapeClass: "chevron-right",
  },
  {
    id: 2,
    title: (
      <>
        <span>Fan Insight</span> & Media <br />
        <span>Analytics</span> Solution
      </>
    ),
    description: (
      <>
        Understand what audiences watch, share, and respond to with{" "}
        <strong>content performance reporting</strong>, campaign analysis, and{" "}
        <strong>engagement dashboards</strong> built for modern sports brands.
      </>
    ),
    image: feature3,
    layout: "middle",
    shapeClass: "sign-left",
  },
];

const Features = () => {
  const navigate = useNavigate();

  return (
    <>
      {featureData.map((feature) => (
        <div
          key={feature.id}
          className={`feature-container ${
            feature.layout === "middle" ? "middle-feature" : ""
          }  ${feature.layout === "right" ? "right-feature" : ""} `}
        >
          {(feature.layout === "left" || feature.layout === "middle") && (
            <>
              {feature.layout === "left" ? (
                <picture className="Responsive-back">
                  <img src={feature.image} alt={feature.figcaption} />
                  <figcaption style={{ paddingTop: "10px" }}>
                    {feature.figcaption}
                  </figcaption>
                </picture>
              ) : (
                <div
                  className={`shape-outer ${feature.shapeClass} Responsive-back`}
                >
                  <div
                    className={`shape-inner ${feature.shapeClass}`}
                    style={{ backgroundImage: `url(${feature.image})` }}
                  />
                </div>
              )}
            </>
          )}

          <div className="feature-content">
            <h2 className="feature-title">{feature.title}</h2>
            <p className="feature-description">{feature.description}</p>
            <button
              className="fancy-button"
              onClick={() => navigate("/productdescription")}
            >
              Explore Platform
            </button>
          </div>

          {feature.layout === "right" && (
            <div
              className={`shape-outer ${feature.shapeClass} Responsive-back`}
            >
              <div
                className={`shape-inner ${feature.shapeClass}`}
                style={{ backgroundImage: `url(${feature.image})` }}
              />
            </div>
          )}
        </div>
      ))}
    </>
  );
};

export default Features;
