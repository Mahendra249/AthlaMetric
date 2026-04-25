import "./MidSection.css";
import "../ParallelElements/ParallelElements.css";
import { sports3d } from "../../assets";
import { useNavigate } from "react-router-dom";

const MidSection = () => {
  const navigate = useNavigate();
  return (
    <section
      className="preamble"
      data-parallax="none"
      style={{ position: "relative" }}
    >
      <div className="preamble-backimg">
        <img
          src="https://www.pixelstalk.net/wp-content/uploads/images5/Free-Download-Cool-Sports-Computer-Wallpaper-HD.jpg"
          alt="Sports analytics background"
        />
      </div>
      <div className="content">
        <h2 className="animated-text">
          <span className="animated-name-head">
            Athla<i>M</i>etric -
          </span>{" "}
          Deep Sports Analytics For Teams That Want An Edge
        </h2>
        <p>
          <strong>AthlaMetric</strong> helps clubs, academies, and media teams
          understand performance, audience behavior, and operational trends
          through practical analytics systems.
        </p>
        <p>
          Build better workflows for coaches, analysts, and decision-makers with
          dashboards that turn data into action.
        </p>
        <button
          className="fancy-button width-discover-btn-mid"
          onClick={() => navigate("/products")}
        >
          Explore Solutions
        </button>
      </div>

      <img
        src={sports3d}
        alt="AthlaMetric expertise section"
        className="preamble-image"
      />
    </section>
  );
};

export default MidSection;
