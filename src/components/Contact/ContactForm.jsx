import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaTelegram, FaWhatsapp } from "react-icons/fa";
import { MdLocationPin } from "react-icons/md";
import "./ContactForm.css";
import Swal from "sweetalert2";
import { countryCodes } from "../utils/CountryCode";

const ContactForm = ({ heading }) => {
  const [countryCode, setCountryCode] = useState("+91");

  const initialValues = {
    name: "",
    email: "",
    phone: "",
    message: "",
    services: {
      performanceAnalytics: false,
      scoutingRecruitment: false,
      fanInsights: false,
      customDashboards: false,
      other: false,
    },
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
      .required("Phone number is required"),
    message: Yup.string().required("Message is required"),
  });

  const onSubmit = async (data, { resetForm }) => {
    const finalData = {
      ...data,
      phone: `${countryCode}${data.phone}`,
      services: Object.keys(data.services).filter((key) => data.services[key]),
    };

    try {
      const response = await fetch("https://formspree.io/f/mblrobnw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      if (response?.ok) {
        Swal.fire({
          title: "Success!",
          text: "Your inquiry has been submitted successfully.",
          icon: "success",
          confirmButtonText: "Okay",
        });
        resetForm();
      } else {
        Swal.fire({
          title: "Error!",
          text: "There was a problem submitting your form. Please try again.",
          icon: "error",
          confirmButtonText: "Okay",
        });
      }
    } catch {
      Swal.fire({
        title: "Error!",
        text: "An unexpected error occurred. Please try again later.",
        icon: "error",
        confirmButtonText: "Okay",
      });
    }
  };

  return (
    <div className="ContactForm-parent !py-2">
      <section className="contact-form-child ">
        {heading && (
          <div className="contact-header">
            <span className="contact-heading">
              <span className="text-red-500">C</span>ontact Us
            </span>
          </div>
        )}

        <div className="contact-form ">
          <div className="contactBoxWrapper-unique">
            <div className="contactCardItem-unique">
              <a
                href="https://t.me/athlametric"
                target="_blank"
                rel="noopener noreferrer"
                className="contactIconWrapper-unique"
                aria-label="Chat with us on Telegram"
              >
                <FaTelegram size={28} color="cyan" />
              </a>
              <div className="contactCardContent-unique">
                <p className="contactCardLabel-unique">Chat on</p>
                <p className="contactCardTitle-unique">Telegram</p>
                <p className="contactCardDescription-unique">
                  Start a discovery conversation with our team.
                </p>
              </div>
            </div>

            <div className="contactCardItem-unique">
              <MdLocationPin size={30} color="red" />
              <div className="contactCardContent-unique">
                <p className="contactCardLabel-unique">Working across</p>
                <p className="contactCardTitle-unique">Remote Worldwide</p>
                <p className="contactCardDescription-unique">
                  Supporting clubs, academies and sports brands remotely.
                </p>
              </div>
            </div>

            <div className="contactCardItem-unique">
              <a
                href="https://wa.me/+918618656505"
                target="_blank"
                rel="noopener noreferrer"
                className="contactIconWrapper-unique"
                aria-label="Chat with us on WhatsApp"
              >
                <FaWhatsapp size={28} color="green" />
              </a>
              <div className="contactCardContent-unique">
                <p className="contactCardLabel-unique">Chat on</p>
                <p className="contactCardTitle-unique">WhatsApp</p>
                <p className="contactCardDescription-unique">
                  Share your project goals and timeline with us.
                </p>
              </div>
            </div>
          </div>
          <div className="contact-form-container">
            <div className="left-side-child ">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d57011.99651757332!2d14.226370542981408!3d36.07450835588535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sPharmacies!5e0!3m2!1sen!2sin!4v1747398180780!5m2!1sen!2sin"
                width="600"
                height="600"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              />
            </div>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={onSubmit}
            >
              {() => (
                <Form
                  className="contact-form-parent w-full md:!w-full"
                  role="form"
                >
                  <div className="form-group">
                    <div className="form-heading">
                      <h2>
                        <span style={{ color: "red", fontSize: "20px" }}>
                          Tell
                        </span>{" "}
                        <span style={{ fontSize: "20px" }}>us</span> what your
                        team needs.
                        <br />
                        We will build the right analytics path.
                      </h2>
                      <p className="para-form-heading">
                        Whether you are a club, academy, media company, or sports
                        startup, we would love to hear about your goals.
                      </p>
                    </div>
                    <div className="form-input-group">
                      <Field
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="w-full placeholder-white !text-white !p-3 rounded-md focus:outline-none"
                      />
                      <ErrorMessage
                        name="name"
                        component="div"
                        className="text-red-500"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <div className="form-input-group">
                      <Field
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="w-full placeholder-white !text-white !p-3 rounded-md focus:outline-none"
                      />
                      <ErrorMessage
                        name="email"
                        component="div"
                        className="text-red-500"
                      />
                    </div>
                  </div>

                  <div className="form-group flex flex-col gap-2">
                    <div className="form-phone-number">
                      <label htmlFor="countryCode"></label>
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        aria-label="Select your country code"
                        className="select-part-countryCode"
                      >
                        {countryCodes.map((item) => (
                          <option key={item.code} value={item.code}>
                            {item.code} {item.name}
                          </option>
                        ))}
                      </select>

                      <Field
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        className="w-full placeholder-gray !text-white !p-3 rounded-md focus:outline-none"
                      />
                    </div>
                    <ErrorMessage
                      name="phone"
                      component="div"
                      className="text-red-500 "
                    />
                  </div>

                  <div className="form-input-group">
                    <Field
                      as="textarea"
                      name="message"
                      rows="5"
                      placeholder="Tell us about your team, workflow, or project."
                      className="w-full placeholder-white !text-white !p-3 rounded-md focus:outline-none"
                    />
                    <ErrorMessage
                      name="message"
                      component="div"
                      className="text-red-500"
                    />
                  </div>

                  <div className="form-input-checkbox">
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="services.performanceAnalytics"
                        className="w-3 h-3 rounded-md border-gray-300 cursor-pointer"
                      />
                      <span className="span-tag-label">Performance Analytics</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="services.scoutingRecruitment"
                        className="w-3 h-3 rounded-md border-gray-300 cursor-pointer"
                      />
                      <span className="span-tag-label">Scouting and Recruitment</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="services.fanInsights"
                        className="w-3 h-3 rounded-md border-gray-300 cursor-pointer"
                      />
                      <span className="span-tag-label">Fan Insight Reporting</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="services.customDashboards"
                        className="w-3 h-3 rounded-md border-gray-300 cursor-pointer"
                      />
                      <span className="span-tag-label">Custom Dashboard Build</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <Field
                        type="checkbox"
                        name="services.other"
                        className="w-3 h-3 rounded-md border-gray-300 cursor-pointer"
                      />
                      <span className="span-tag-label">Other Services</span>
                    </label>
                  </div>

                  <div className="flex justify-center items-center">
                    <button type="submit" className="send-btn-contact">
                      SEND
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactForm;
