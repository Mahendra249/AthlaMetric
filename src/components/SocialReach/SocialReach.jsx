import { FaWhatsapp, FaTelegramPlane, FaSkype } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./SocialReach.css";
import { BiWorld } from "react-icons/bi";

const SocialReach = () => {
  return (
    <div className="social-reach">
      <a
        href="https://wa.me/+918618656505?text=Hello%20AthlaMetric%20team,%20I%20want%20to%20learn%20more%20about%20your%20sports%20analytics%20services."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="whatsapp"
      >
        <FaWhatsapp />
      </a>
      <a
        href="/contact"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact page"
        className="email rapid"
      >
        <BiWorld />
      </a>

      <a
        href="https://t.me/athlametric"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
        className="telegram"
      >
        <FaTelegramPlane />
      </a>
      <a
        href="skype:live:.cid.6b5756bc6ad80f3d?chat"
        className="skype"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Skype"
      >
        <FaSkype />
      </a>
      <a
        href="mailto:hello@athlametric.com"
        className="email"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email"
      >
        <MdEmail />
      </a>
    </div>
  );
};

export default SocialReach;
