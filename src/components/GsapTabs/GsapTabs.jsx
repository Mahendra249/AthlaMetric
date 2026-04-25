import { useEffect } from "react";
import gsap from "gsap";
import Flip from "gsap/Flip";
import CustomEase from "gsap/CustomEase";
import "./GsapTabs.css";

export default function GsapTabs() {
  useEffect(() => {
    gsap.registerPlugin(Flip, CustomEase);
    CustomEase.create("osmo-ease", "0.625, 0.05, 0, 1");
    gsap.defaults({ ease: "osmo-ease", duration: 0.8 });

    function initFlipButtons() {
      let wrappers = document.querySelectorAll('[data-flip-button="wrap"]');

      wrappers.forEach((wrapper) => {
        let buttons = wrapper.querySelectorAll('[data-flip-button="button"]');
        let bg = wrapper.querySelector('[data-flip-button="bg"]');

        buttons.forEach(function (button) {
          button.addEventListener("mouseenter", function () {
            const state = Flip.getState(bg);
            this.appendChild(bg);
            Flip.from(state, { duration: 0.4 });
          });

          button.addEventListener("focus", function () {
            const state = Flip.getState(bg);
            this.appendChild(bg);
            Flip.from(state, { duration: 0.4 });
          });

          button.addEventListener("mouseleave", function () {
            const state = Flip.getState(bg);
            const activeLink = wrapper.querySelector(".active");
            activeLink.appendChild(bg);
            Flip.from(state, { duration: 0.4 });
          });

          button.addEventListener("blur", function () {
            const state = Flip.getState(bg);
            const activeLink = wrapper.querySelector(".active");
            activeLink.appendChild(bg);
            Flip.from(state, { duration: 0.4 });
          });
        });
      });
    }

    function initTabSystem() {
      let wrappers = document.querySelectorAll('[data-tabs="wrapper"]');

      wrappers.forEach((wrapper) => {
        let nav = wrapper.querySelector('[data-tabs="nav"]');
        let buttons = nav.querySelectorAll('[data-tabs="button"]');
        let contentWrap = wrapper.querySelector('[data-tabs="content-wrap"]');
        let contentItems = contentWrap.querySelectorAll(
          '[data-tabs="content-item"]'
        );
        let visualWrap = wrapper.querySelector('[data-tabs="visual-wrap"]');
        let visualItems = visualWrap.querySelectorAll(
          '[data-tabs="visual-item"]'
        );

        let activeButton = buttons[0];
        let activeContent = contentItems[0];
        let activeVisual = visualItems[0];
        let isAnimating = false;

        function switchTab(index, initial = false) {
          if (!initial && (isAnimating || buttons[index] === activeButton))
            return;
          isAnimating = true;

          const outgoingContent = activeContent;
          const incomingContent = contentItems[index];
          const outgoingVisual = activeVisual;
          const incomingVisual = visualItems[index];

          let outgoingLines =
            outgoingContent.querySelectorAll("[data-tabs-fade]") || [];
          let incomingLines =
            incomingContent.querySelectorAll("[data-tabs-fade]");

          const timeline = gsap.timeline({
            defaults: { ease: "power3.inOut" },
            onComplete: () => {
              if (!initial) {
                outgoingContent && outgoingContent.classList.remove("active");
                outgoingVisual && outgoingVisual.classList.remove("active");
              }
              activeContent = incomingContent;
              activeVisual = incomingVisual;
              isAnimating = false;
            },
          });

          incomingContent.classList.add("active");
          incomingVisual.classList.add("active");

          timeline
            .to(outgoingLines, { y: "-2em", autoAlpha: 0 }, 0)
            .to(outgoingVisual, { autoAlpha: 0, xPercent: 3 }, 0)
            .fromTo(
              incomingLines,
              { y: "2em", autoAlpha: 0 },
              { y: "0em", autoAlpha: 1, stagger: 0.075 },
              0.4
            )
            .fromTo(
              incomingVisual,
              { autoAlpha: 0, xPercent: 3 },
              { autoAlpha: 1, xPercent: 0 },
              "<"
            );

          activeButton && activeButton.classList.remove("active");
          buttons[index].classList.add("active");
          activeButton = buttons[index];
        }

        switchTab(0, true);

        buttons.forEach((button, i) => {
          button.addEventListener("click", () => switchTab(i));
        });

        contentItems[0].classList.add("active");
        visualItems[0].classList.add("active");
        buttons[0].classList.add("active");
      });
    }

    initTabSystem();
    initFlipButtons();
  }, []);

  return (
    <section className="cloneable">
      <div data-tabs="wrapper" className="tab-layout">
        <div className="tab-layout-col">
          <div className="tab-layout-container">
            <div className="tab-container">
              <div className="tab-container-top">
                <h1 className="tab-layout-heading">
                  Explore how AthlaMetric supports modern sports operations
                </h1>
                <div
                  data-flip-button="wrap"
                  data-tabs="nav"
                  className="filter-bar"
                >
                  <button
                    data-tabs="button"
                    data-flip-button="button"
                    className="filter-button active"
                  >
                    <div className="filter-button__p">Performance</div>
                    <div data-flip-button="bg" className="tab-button__bg"></div>
                  </button>
                  <button
                    data-tabs="button"
                    data-flip-button="button"
                    className="filter-button"
                  >
                    <div className="filter-button__p">Scouting</div>
                  </button>
                  <button
                    data-tabs="button"
                    data-flip-button="button"
                    className="filter-button"
                  >
                    <div className="filter-button__p">Advisory</div>
                  </button>
                </div>
              </div>
              <div className="tab-container-bottom">
                <div data-tabs="content-wrap" className="tab-content-wrap">
                  <div
                    data-tabs="content-item"
                    className="tab-content-item active"
                  >
                    <h2 data-tabs-fade="" className="tab-content__heading">
                      <span style={{ color: "#3cff3c", fontSize: "22px" }}>
                        Coach-ready
                      </span>{" "}
                      reporting
                    </h2>
                    <p data-tabs-fade="" className="content-p opacity--80">
                      Give staff the match, training, and development insights they
                      need without overwhelming them with noise.
                    </p>
                  </div>
                  <div data-tabs="content-item" className="tab-content-item">
                    <h2 data-tabs-fade="" className="tab-content__heading">
                      <span style={{ color: "#cc0a0a", fontSize: "22px" }}>
                        Structured
                      </span>{" "}
                      recruitment
                    </h2>
                    <p data-tabs-fade="" className="content-p opacity--80">
                      Organize prospect comparisons, player notes, and role-based
                      grading in a cleaner workflow for decision-makers.
                    </p>
                  </div>
                  <div data-tabs="content-item" className="tab-content-item">
                    <h2 data-tabs-fade="" className="tab-content__heading">
                      <span style={{ color: "rgb(68 200 255)", fontSize: "22px" }}>
                        Ongoing
                      </span>{" "}
                      advisory
                    </h2>
                    <p data-tabs-fade="" className="content-p opacity--80">
                      Combine dashboard planning, reporting design, and analytics
                      strategy support for a system that continues to improve.
                    </p>
                  </div>
                </div>
                <a id="form-button" className="tab-content__button">
                  <button className="fancy-button gsap-tab-btn">
                    View Capabilities
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="tab-layout-col">
          <div data-tabs="visual-wrap" className="tab-visual-wrap">
            <div data-tabs="visual-item" className="tab-visual-item active">
              <img
                src="https://images.pexels.com/photos/3764011/pexels-photo-3764011.jpeg?auto=compress&cs=tinysrgb&w=1200"
                loading="lazy"
                alt="Performance analytics"
                className="tab-image"
              />
            </div>
            <div data-tabs="visual-item" className="tab-visual-item">
              <img
                src="https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=1200"
                loading="lazy"
                alt="Scouting review"
                className="tab-image"
              />
            </div>
            <div data-tabs="visual-item" className="tab-visual-item">
              <img
                src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200"
                loading="lazy"
                alt="Sports strategy meeting"
                className="tab-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
