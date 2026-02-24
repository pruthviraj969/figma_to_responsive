import React from "react";
import "./JoinCTA.css";
import banner from "../assets/Product-hunt-banner-image.webp";

const JoinCTA = () => {
  return (
    <section className="join-wrapper">
      <div className="container">

        {/* Top Heading */}
        <h2 className="section-title">
          Join Thousands of Professionals Using LeadCRM
        </h2>

        {/* Banner Image */}
        <div className="banner">
          <img src={banner} alt="LeadCRM Banner" />
        </div>

        {/* CTA Button */}
        <div className="cta-container">
          <button className="cta-btn">
            Get Started Today
            <span className="arrow">→</span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default JoinCTA;