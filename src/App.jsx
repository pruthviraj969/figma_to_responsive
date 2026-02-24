import React from "react";
import "./App.css";
import { FaHubspot, FaSalesforce, FaChrome, FaStar } from "react-icons/fa";
import { SiPiped } from "react-icons/si";
import ComparisonSection from "./component/ComparisonSection";
import HowItWorks from "./component/HowItWorks";
import Testimonials from "./component/Testimonials";
import SalesSolutions from "./component/SalesSolutions";
import SupportedCRM from "./component/SupportedCRM";
import JoinProfessionals from "./component/JoinProfessionals";
import Footer from "./component/Footer";
import JoinCTA from "./component/JoinCTA";

function App() {
  return (
    <div className="app">
      <Navbar />
      <HeroSection />
      <ComparisonSection />
      <HowItWorks/>
      <Testimonials/>
      <SalesSolutions/>
      <SupportedCRM/>
      <JoinProfessionals/>
      <JoinCTA/>
      <Footer/>
    </div>
  );
}

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon">LC</span>
        <span className="logo-text">LEADCRM.IO</span>
      </div>

      <ul className="nav-links">
        <li>Product ▾</li>
        <li>Pricing</li>
        <li>Resources ▾</li>
        <li>Company ▾</li>
      </ul>

      <div className="nav-actions">
        <button className="btn primary">Get Your Free Account</button>
        <button className="btn outline">Login</button>
      </div>
    </nav>
  );
};

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="badge">
        🚀 Thousands of Professionals using LeadCRM
      </div>

      <h1>
        LinkedIn CRM Integration <br />
        Capture, Sync and Enrich in{" "}
        <span className="highlight">Both Ways</span>
      </h1>

      <p className="subtitle">
        Automatically sync LinkedIn prospects to your CRM and overlay existing
        CRM contacts on LinkedIn profiles. Complete bi-directional integration
        with HubSpot, Salesforce, and Pipedrive.
      </p>

      <div className="works-with">
        <span>Works with</span>
        <div className="icons">
          <FaHubspot />
          <SiPiped />
          <FaSalesforce />
        </div>
      </div>

      <div className="ratings">
        <div className="rating">
          <FaChrome />
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>
          <span>5/5</span>
        </div>

        <div className="rating">
          <FaChrome />
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>
          <span>5/5</span>
        </div>
      </div>

      <div className="cta-buttons">
        <button className="chrome-btn">
          <FaChrome /> Available in Chrome Web Store
        </button>

        <button className="trial-btn">Get a Free Trial Now!</button>
      </div>
    </section>
  );
};

export default App;
