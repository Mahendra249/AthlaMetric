import CasinoGrid from "../components/GridAnimated/CasinoGrid";
import "../Style/Casino.css";
import CasinoBanner from "../components/Banner/CasinoBanner";
import GsapTabs from "../components/GsapTabs/GsapTabs";
import CasinoSection from "../components/CasinoSection/CasinoSection";
const Casino = () => {
  return (
    <div className="CasinoPage">
      <CasinoGrid />
      <CasinoBanner />
      <GsapTabs />
      <CasinoSection />
    </div>
  );
};

export default Casino;
