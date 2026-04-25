import "./Slideshow.css";
import { Slideshow1, Slideshow2, Slideshow3, Slideshow4 } from "../../assets";
import { useNavigate } from "react-router-dom";

const slideImages = [Slideshow1, Slideshow2, Slideshow3, Slideshow4];

const Slideshow = () => {
  const navigate = useNavigate();

  return (
    <div className="slide">
      <div className="slide-overlay">
        <h1>
          Smarter Sports Decisions <span className="highlight">&</span> Stronger
          Teams
        </h1>
        <span className="hero-subtext">
          AthlaMetric builds performance dashboards, scouting workflows, and
          reporting systems for clubs, academies, sports startups, and media
          brands.
        </span>
        <button onClick={() => navigate("/contact")}>Book A Strategy Call</button>
      </div>

      <div className="slide-images">
        {slideImages.map((img, i) => (
          <div
            key={i}
            className="zoomanimate"
            style={{ backgroundImage: `url(${img})` }}
            role="img"
            aria-label={`Slideshow background ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Slideshow;
