import React from "react";
import "./ComparisonSection.css";

import WithLeadCRM from "../assets/With-LeadCRM.webp";
import WithoutLeadCRM from "../assets/Without-LeadCRM.webp";

const ComparisonSection = () => {
  return (
    <section className="comparison">
      
      <h2>Every LinkedIn Prospector faces these daily challenges</h2>

      <div className="cards-wrapper">

        {/* LEFT CARD */}
        <div className="card left-card">

          {/* Image */}
          <div className="card-image">
            <img src={WithoutLeadCRM} alt="Without LeadCRM" />
          </div>

          <h3 className="card-title red">Without LeadCRM</h3>

          <ul className="problem-list">
            <li>
              ❌ <b>Manual Data Entry</b>
              <span className="tag red-tag">3+ Hours wasted daily</span>
              <p>Copying LinkedIn contacts to CRM manually plus losing conversation history</p>
            </li>

            <li>
              ❌ <b>Incomplete Data</b>
              <span className="tag red-tag">60% Data incomplete</span>
              <p>LinkedIn profiles missing email and phones from 700M+ database</p>
            </li>

            <li>
              ❌ <b>No CRM Visibility</b>
              <span className="tag red-tag">Zero context available</span>
              <p>Can't see existing CRM contacts while browsing LinkedIn profiles</p>
            </li>

            <li>
              ❌ <b>Limited Productivity</b>
              <span className="tag red-tag">No smart assistance</span>
              <p>Writing messages manually plus no AI assistant for replies</p>
            </li>
          </ul>
        </div>

        {/* VS Divider */}
        <div className="vs">VS</div>

        {/* RIGHT CARD */}
        <div className="card right-card">

          {/* Image */}
          <div className="card-image">
            <img src={WithLeadCRM} alt="With LeadCRM" />
          </div>

          <h3 className="card-title green">
            With LeadCRM
            <span className="badge">4+ Hours/day Saved</span>
          </h3>

          <ul className="benefit-list">
            <li>
              <b>Complete Bi-Directional Sync</b>
              <p>Automatically sync contacts, messages, and notes between LinkedIn and CRM in real time.</p>
            </li>

            <li>
              <b>700M+ Contacts + Enrichment</b>
              <p>Get verified emails and phone numbers from a vast global database.</p>
            </li>

            <li>
              <b>CRM Overlay on LinkedIn</b>
              <p>See full CRM insights directly on LinkedIn profiles without switching tabs.</p>
            </li>

            <li>
              <b>AI Response + Templates + Bulk Exports</b>
              <p>Save time with AI-crafted replies, pre-built templates and exports.</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="cta-section">
        <button className="cta-btn">Start Using LeadCRM Now</button>
        <p className="save-text">Save 40+ hours every Month</p>
      </div>
    </section>
  );
};

export default ComparisonSection;