import { useEffect, useState } from "react";
import "./CasinoSection.css";
import { casino3d } from "../../assets";

const mockCasinoData = [
  {
    id: 1,
    name: "AthlaMetric Advisory",
    description:
      "We design practical analytics systems for sports organizations that need better reporting, clearer workflows, and stronger decision support.",
    image: { casino3d },
    stats: [
      { value: "Custom", label: "Delivery" },
      { value: "Weekly", label: "Check-ins" },
      { value: "99.9%", label: "Reporting Reliability" },
    ],
  },
];

const CasinoSection = () => {
  const [casinoProviders, setCasinoProviders] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setCasinoProviders(mockCasinoData);
    }, 1000);
  }, []);

  return (
    <div className="waveBox-wrapper">
      {casinoProviders.length === 0 ? (
        <p>Loading service overview...</p>
      ) : (
        casinoProviders.map((provider) => (
          <article key={provider.id} className="waveBox-article">
            <div
              className="waveBox-image"
              style={{
                minHeight: "180px",
                width: "10%",
                flexShrink: 0,
              }}
              aria-label={`${provider.name} logo`}
            />
            <img style={{ maxHeight: "320px" }} src={casino3d} alt="" />

            <section className="waveBox-section">
              <h2 className="waveBox-heading">{provider.name}</h2>

              <aside className="waveBox-analysis">
                {provider.stats.map((stat, i) => (
                  <div key={i} className="waveBox-item">
                    <span>{stat.value}</span>
                    {stat.label}
                  </div>
                ))}
              </aside>
              <p className="waveBox-paragraph">{provider.description}</p>
              <button className="fancy-button wave-box-btn">
                Explore Services
              </button>
            </section>
          </article>
        ))
      )}
    </div>
  );
};

export default CasinoSection;
