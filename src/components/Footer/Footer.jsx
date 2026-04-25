import "./Footer.css";
import { FaSkype, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <div>
      <section className="zfooter">
        <div className="w-layout-blockcontainer zcontainer w-container">
          <div className="div-block-13">
            <div className="footer-logo-wrapper">
              <p className="footer-logo">
                Athla
                <span style={{ color: "#EB4444", fontWeight: "800" }}>M</span>
                etric
              </p>
            </div>
            <div className="div-block-12">
              <div className="fakehr"></div>
            </div>
            <div className="md:flex hidden gap-2 items-center md:flex-row ">
              <a
                href="skype:live:.cid.6b5756bc6ad80f3d?chat"
                className=""
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact via Skype"
              >
                <FaSkype
                  className=" bg-blue-400 rounded-full  !text-xl !p-2 "
                  color="white"
                  size={35}
                />
              </a>
              <a
                href="https://t.me/athlametric"
                target="_blank"
                rel="noopener noreferrer"
                className=""
                aria-label="Contact via Telegram"
              >
                <FaTelegramPlane
                  className=" bg-blue-400 rounded-full  !text-xl !p-2 "
                  color="white"
                  size={35}
                />
              </a>
              <a
                href="https://wa.me/+918618656505?text=Hello%20AthlaMetric%20team,%20I%20want%20to%20learn%20more%20about%20your%20sports%20analytics%20services."
                target="_blank"
                rel="noopener noreferrer"
                className=""
                aria-label="Contact via WhatsApp"
              >
                <FaWhatsapp
                  className=" bg-green-400  rounded-full  !text-xl !p-2 "
                  color="white"
                  size={35}
                />
              </a>
            </div>
          </div>
          <div className="div-block-14 flex">
            <div className="div-block-15">
              <NavLink to={"/Services"} className={`!no-underline`}>
                <p className="!text-sm !font-semibold ">Services</p>
              </NavLink>
              <NavLink to={"/productdescription"} className={`!no-underline`}>
                <p className="!text-sm !font-semibold">Platform</p>
              </NavLink>
              <NavLink to={"/Sports"} className={`!no-underline`}>
                <p className="!text-sm !font-semibold">Expertise</p>
              </NavLink>
              <NavLink to={"/contact"} className={`!no-underline`}>
                <p className="!text-sm !font-semibold !no-underline">Contact</p>
              </NavLink>
            </div>
            <div className="div-block-19 ">
              <NavLink to={"/"} className={`!no-underline`}>
                <p className="!text-sm !font-semibold">Home</p>
              </NavLink>
              <NavLink to={"/products"} className={`!no-underline`}>
                <p className="!text-sm !font-semibold ">Solutions</p>
              </NavLink>
              <NavLink to={"/Sports"} className={`!no-underline`}>
                <p className="!text-sm !font-semibold ">Expertise</p>
              </NavLink>
              <NavLink to={"/Services"} className={`!no-underline`}>
                <p className="!text-sm !font-semibold ">Services</p>
              </NavLink>
            </div>
          </div>
          <div className="footer-text !text-white">
            AthlaMetric helps sports organizations turn data into decisions.
          </div>
        </div>
      </section>
    </div>
  );
};

export default Footer;
