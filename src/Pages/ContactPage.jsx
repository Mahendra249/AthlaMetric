import { useRef, useState } from "react";
import ContactForm from "../components/Contact/ContactForm";
import "../components/Contact/ContactForm.css";
import { FaCopy } from "react-icons/fa";
import { message } from "antd";
import Lottie from "lottie-react";
import bank from "../assets/Lottiefiles/bank.json";

const ContactPage = () => {
  const [activeTab, setActiveTab] = useState("inr");
  const [activeIndex, setActiveIndex] = useState(0);
  const tabsRef = useRef(null);

  const bankTabs = [
    {
      name: "Discovery Process",
      value: "inr",
    },
    {
      name: "Delivery Model",
      value: "usdt",
    },
  ];

  const accountDetails = [
    { name: "Step 1", value: "Discovery call and goals review" },
    { name: "Step 2", value: "Workflow and data audit" },
    { name: "Step 3", value: "Solution proposal and roadmap" },
    { name: "Step 4", value: "Dashboard build and testing" },
    { name: "Step 5", value: "Launch and team onboarding" },
    { name: "Typical Start", value: "Within 7 business days" },
  ];

  const usdtDetails = [
    { name: "Delivery Style", value: "Project based or retainer" },
    { name: "Support", value: "Weekly check-ins and async updates" },
    { name: "Outputs", value: "Dashboards, reports, and strategic guidance" },
  ];

  return (
    <div className="contact-page-parent">
      <div className="bank-details-parent">
        <div className="heading-tag-line-parent">
          <h2 className="heading-tag-line-bank">
            We turn sports data into clear decisions and repeatable workflows
          </h2>
        </div>
        <div className="bank-details-child">
          <div className="bank-tabs-parent">
            <div className="bank-tabs-container">
              <div className="bank-tabs-child" ref={tabsRef}>
                <div
                  className="active-tab-slider"
                  style={{
                    transform: `translateX(${activeIndex * 100}%)`,
                  }}
                />
                {bankTabs.map((item, index) => (
                  <div
                    key={item.value}
                    className={`tabs-items ${
                      activeTab === item.value ? "active-Tab" : ""
                    }`}
                    onClick={() => {
                      setActiveTab(item.value);
                      setActiveIndex(index);
                    }}
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            </div>

            <div className="inr-details">
              <div className="heading-account">
                {activeTab === "inr" ? "How we begin" : "How we work"}
              </div>
              <div className="account-details">
                {activeTab === "inr" && (
                  <div className="account-details-child">
                    {accountDetails.map((item) => (
                      <div className="account-number" key={item.name}>
                        <h4 className="account-heading-name">{item?.name}:</h4>
                        <span className="account-number-span">
                          {item?.value}
                          <button
                            className="copy-button"
                            onClick={() => {
                              navigator.clipboard.writeText(item?.value);
                              message.success("Copied to Clipboard");
                            }}
                          >
                            <FaCopy size={18} />
                          </button>
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "usdt" && (
                  <div className="account-details-child">
                    {usdtDetails.map((item) => (
                      <div className="account-number" key={item.name}>
                        <h4 className="account-heading-name">{item?.name}:</h4>
                        <span className="account-number-span">
                          {item?.value}
                          <button
                            className="copy-button"
                            onClick={() => {
                              navigator.clipboard.writeText(item?.value);
                              message.success("Copied to Clipboard");
                            }}
                          >
                            <FaCopy size={18} />
                          </button>
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="lottifiles-part-bank">
                  <Lottie animationData={bank} loop={true} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ContactForm />
    </div>
  );
};

export default ContactPage;
