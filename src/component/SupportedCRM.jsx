import React from "react";
import "./SupportedCRM.css";
import SupportedImage from "../assets/leadcrm-supported-2048x848.png";

const SupportedCRM = () => {
  return (
    <section className="supported-section">
      <div className="container">

        {/* Header */}
        <div className="header">
          <h2>Our Supported LeadCRM</h2>
          <p>
            LeadCRM provides Native Integrations with popular CRM tools to make
            the most out of your LinkedIn prospecting. We don’t want you to miss
            any revenue opportunity on the internet!
          </p>
        </div>

        {/* Flow Image */}
        <div className="supported-image-wrapper">
          <img
            src={SupportedImage}
            alt="LeadCRM Supported Integrations"
          />
        </div>

        {/* CTA */}
        <div className="cta">
          <button>Lets Integrate your CRM Now!</button>
        </div>

      </div>
    </section>
  );
};

export default SupportedCRM;