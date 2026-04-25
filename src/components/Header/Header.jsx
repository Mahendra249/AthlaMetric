import { useEffect, useState } from "react";
import "./Header.css";
import { IoMenu } from "react-icons/io5";
import Sidebar from "../Sidebar/Sidebar";
import { useLocation, useNavigate } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleMenuClick = () => {
    setIsOpen(!isOpen);
  };

  const handleClick = (item) => {
    if (item === "Home") navigate("/");
    if (item === "Solutions") navigate("/products");
    if (item === "Expertise") navigate("/Sports");
    if (item === "Services") navigate("/Services");
    if (item === "Platform") navigate("/productdescription");
    if (item === "Contact") navigate("/contact");
  };

  return (
    <>
      <div className={`header-container ${isFixed ? "header-fixed" : ""}`}>
        <div
          style={{ display: "flex", flexDirection: "column", width: "100%" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: ".8rem 1rem",
            }}
          >
            <div className="menuicon" onClick={handleMenuClick}>
              <IoMenu />
            </div>
            <div className="logo">
              <span>Athla</span>
              <span className="animated-x">M</span>
              <span>etric</span>
            </div>

            <div className="header-items">
              <ul>
                <li
                  className={`${pathname === "/" ? "active" : ""}`}
                  onClick={() => handleClick("Home")}
                >
                  Home
                </li>
                <li
                  className={`${pathname === "/products" ? "active" : ""}`}
                  onClick={() => handleClick("Solutions")}
                >
                  Solutions
                </li>
                <li
                  className={`${pathname === "/Sports" ? "active" : ""}`}
                  onClick={() => handleClick("Expertise")}
                >
                  Expertise
                </li>
                <li
                  className={`${pathname === "/Services" ? "active" : ""}`}
                  onClick={() => handleClick("Services")}
                >
                  Services
                </li>
                <li
                  className={`${
                    pathname === "/productdescription" ? "active" : ""
                  }`}
                  onClick={() => handleClick("Platform")}
                >
                  Platform
                </li>
                <li
                  className={`${pathname === "/contact" ? "active" : ""}`}
                  onClick={() => handleClick("Contact")}
                >
                  Contact
                </li>
              </ul>
            </div>

            <div className="client-area-header"></div>
          </div>
        </div>

        {isOpen && <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />}
      </div>
    </>
  );
};

export default Header;
