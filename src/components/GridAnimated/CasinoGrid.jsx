import { useEffect, useState } from "react";
import "./GridAnimated.css";

const CasinoGrid = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMenuOpen(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="grid-main-container">
      <div className="grid-animated">
        <button
          type="button"
          className={`menu-button js-menu-trigger ${
            menuOpen ? "menu-trigger--menu-open" : ""
          }`}
          aria-label="Click to open menu"
          onClick={toggleMenu}
        ></button>

        {menuOpen === false && (
          <div className="pen-title js-menu-trigger" onClick={toggleMenu}>
            <p>Welcome To AthlaMetric</p>
            <div className="info blink">Explore Services</div>
          </div>
        )}

        <div className={`menu js-menu ${menuOpen ? "menu--open" : ""}`}>
          <div className="menu__item">
            <div className="menu__item__bg-container"></div>
            <div className="menu__item__content">
              <a href="#" className="btn-link">
                Strategy
              </a>
            </div>
          </div>
          <div className="menu__item">
            <div className="menu__item__bg-container"></div>
            <div className="menu__item__content">
              <a href="#" className="btn-link">
                Reporting
              </a>
            </div>
          </div>
          <div className="menu__item">
            <div className="menu__item__bg-container"></div>
            <div className="menu__item__content">
              <nav className="main-navigation">
                <a className="main-navigation__link" href="#">
                  Performance
                </a>
                <a className="main-navigation__link" href="#">
                  Scouting
                </a>
                <a className="main-navigation__link" href="#">
                  Media Insight
                </a>
                <a className="main-navigation__link" href="#">
                  Advisory
                </a>
              </nav>
            </div>
          </div>
          <div className="menu__item">
            <div className="menu__item__bg-container"></div>
            <div className="menu__item__content">
              <a href="#" className="btn-link">
                Dashboards
              </a>
            </div>
          </div>
          <div className="menu__item">
            <div className="menu__item__bg-container"></div>
            <div className="menu__item__content">
              <a href="#" className="btn-link">
                Advisory
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CasinoGrid;
