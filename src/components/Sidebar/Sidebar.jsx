import { useState, useEffect } from "react";
import { RiSettings3Line } from "react-icons/ri";
import { MdSportsScore, MdOutlineAnalytics } from "react-icons/md";
import { GrResources } from "react-icons/gr";
import "./Sidebar.css";
import { IoCloseSharp } from "react-icons/io5";
import { useLocation, useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [animateClass, setAnimateClass] = useState("");
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (isOpen) {
      setAnimateClass("open");
      document.body.style.overflow = "hidden";
    } else {
      setAnimateClass("close");
      setTimeout(() => setAnimateClass(""), 400);
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  const handleClick = (item) => {
    navigate(item);
    setIsOpen(false);
  };

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? "show" : ""}`}
        onClick={() => setIsOpen(false)}
      ></div>

      <div className={`sidebar ${animateClass}`}>
        <div className="logo-closebtn">
          <div className="logo">
            <span>Athla</span>
            <span style={{ color: "red", fontSize: "20px" }}>M</span>
            <span>etric</span>
          </div>
          <span className="crossicon" onClick={() => setIsOpen(false)}>
            <IoCloseSharp />
          </span>
        </div>
        <ul className="sidebar-items">
          <li
            onClick={() => handleClick("/")}
            className={`${pathname === "/" ? "active" : ""}`}
          >
            <span>
              <FaHome />
            </span>
            Home
          </li>
          <li
            onClick={() => handleClick("/products")}
            className={`${pathname === "/products" ? "active" : ""}`}
          >
            <span>
              <RiSettings3Line />
            </span>
            Solutions
          </li>
          <li
            onClick={() => handleClick("/Sports")}
            className={`${pathname === "/Sports" ? "active" : ""}`}
          >
            <span>
              <MdSportsScore />
            </span>
            Expertise
          </li>
          <li
            onClick={() => handleClick("/Services")}
            className={`${pathname === "/Services" ? "active" : ""}`}
          >
            <span>
              <MdOutlineAnalytics />
            </span>
            Services
          </li>
          <li
            onClick={() => handleClick("/contact")}
            className={`${pathname === "/contact" ? "active" : ""}`}
          >
            <span>
              <GrResources />
            </span>
            Contact
          </li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
