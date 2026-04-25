import "../Style/Home.css";
import "../components/ParallelElements/ParallelElements.css";
import Slideshow from "../components/Slideshow/SlideShow";
import Features from "../components/Features/Features";
import ServicePart from "../components/ServicePart/ServicePart";
import ContactForm from "../components/Contact/ContactForm";
import AnalyticSummary from "../components/Sports/AnalyticSummary";
import NewCards from "../components/FeatureCards/NewCards";
const Home = () => {
  return (
    <div className="Home-container">
      <Slideshow />
      <NewCards />
      <Features />
      <ServicePart />
      <AnalyticSummary />
      <ContactForm heading={true} />
    </div>
  );
};

export default Home;
