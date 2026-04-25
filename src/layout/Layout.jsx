import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import SocialReach from "../components/SocialReach/SocialReach";
import ScrollTracker from "../components/ScrollTracker/ScrollTracker";
import ScrollToTop from "../components/utils/ScrollToTop";

const Layout = () => {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
      <SocialReach />
      <ScrollTracker />
    </>
  );
};

export default Layout;
