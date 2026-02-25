
import { FaHubspot, FaSalesforce, FaChrome, FaStar } from "react-icons/fa";
import { SiPiped } from "react-icons/si";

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

export default HeroSection;