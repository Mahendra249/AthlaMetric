import "../Style/Sports.css";
import GridCard from "../components/GridCards/GridCard";
import SportsMid from "../components/Sports/SportsMid";
import Promo from "../components/Sports/Promo";
import MidSection from "../components/MidSection/MidSection";

const Sports = () => {
  return (
    <div className="sportspage">
      <MidSection/>
      <SportsMid />
      <Promo />
      <GridCard />
    </div>
  );
};

export default Sports;
