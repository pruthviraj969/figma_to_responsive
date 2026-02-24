import React from "react";
import "./HowItWorks.css";

import InstallExtension from "../assets/install-the-extension.webp";
import BrowseLinkedIn from "../assets/Browse-LinkedIn.webp";
import GetEnrichedData from "../assets/Get-Enriched-Data.webp";
import SyncToCRM from "../assets/Sync-to-CRM-Instantly.webp";

const steps = [
  {
    number: "1",
    title: "Install the Extension",
    desc: "Add LeadCRM to Chrome and connect your CRM in 2 minutes—secure and seamless.",
    image: InstallExtension
  },
  {
    number: "2",
    title: "Browse LinkedIn",
    desc: "Use LinkedIn normally, our extension auto-captures data and reveals CRM contacts instantly.",
    image: BrowseLinkedIn
  },
  {
    number: "3",
    title: "Get Enriched Data",
    desc: "Enrich profiles with verified emails, phones, and company data with 95%+ accuracy guaranteed.",
    image: GetEnrichedData
  },
  {
    number: "4",
    title: "Sync to CRM Instantly",
    desc: "Prospect data syncs to your CRM instantly with history, tracking, and AI-powered insights.",
    image: SyncToCRM
  }
];

const HowItWorks = () => {
  return (
    <section className="how-section">
      <div className="container">
        <h2>How it Works</h2>
        <p className="subtitle">From setup to success in 4 simple steps</p>

        <div className="steps">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>

              {/* Image */}
              <div className="mock-image">
                <img src={step.image} alt={step.title} />
              </div>
            </div>
          ))}
        </div>

        <button className="cta-btn">
          Try LeadCRM Now →
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;