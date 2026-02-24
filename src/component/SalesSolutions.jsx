import React, { useState } from "react";
import "./SalesSolutions.css";
import { FaDatabase, FaSyncAlt, FaFileExport, FaBrain } from "react-icons/fa";

import EnrichmentLeft from "../assets/CRM-Data-Enrichment-768x474.webp";
import EnrichmentFilters from "../assets/CRM-Data-Enrichment-d-768x464.png";

const SalesSolutions = () => {
  const [activeTab, setActiveTab] = useState("enrichment");

  return (
    <section className="sales-section">
      <div className="container">

        {/* Header */}
        <div className="sales-header">
          <h2>Complete LinkedIn Sales Solutions</h2>
          <p>Everything you need for professional LinkedIn prospecting</p>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <div
            className={`tab ${activeTab === "enrichment" ? "active" : ""}`}
            onClick={() => setActiveTab("enrichment")}
          >
            <FaDatabase /> CRM Data Enrichment
          </div>

          <div
            className={`tab ${activeTab === "sync" ? "active" : ""}`}
            onClick={() => setActiveTab("sync")}
          >
            <FaSyncAlt /> CRM Data Sync
          </div>

          <div
            className={`tab ${activeTab === "export" ? "active" : ""}`}
            onClick={() => setActiveTab("export")}
          >
            <FaFileExport /> Bulk Export & Enrichment
          </div>

          <div
            className={`tab ${activeTab === "ai" ? "active" : ""}`}
            onClick={() => setActiveTab("ai")}
          >
            <FaBrain /> AI Productivity
          </div>
        </div>

        {/* Info Text */}
        <div className="info-text">
          It’s hard to find the accurate contact data for every prospects by{" "}
          <span className="badge-red">Incomplete Data</span>
        </div>

        {/* Enrichment Content */}
        {activeTab === "enrichment" && (
          <div className="content-grid">

            {/* LEFT CARD */}
            <div className="solution-card">
              <h4>Here is how LeadCRM tackles that situation.</h4>
              <a href="#" className="green-link">
                Try LeadCRM Data Enrichment →
              </a>

              <div className="image-wrapper">
                <div className="image-box">
                  <h5>Verified Email & Phone</h5>
                  <img src={EnrichmentLeft} alt="Verified Email & Phone" />
                </div>

                <div className="image-box">
                  <h5>40+ Search Filters</h5>
                  <img src={EnrichmentFilters} alt="40+ Search Filters" />
                </div>
              </div>
            </div>

            {/* RIGHT CARD */}
            <div className="solution-card">
              <h4>
                If it does not works for you ! try our{" "}
                <span className="green-link">
                  Advanced Waterfall Enrichment →
                </span>
              </h4>

              <div className="waterfall-image">
                <img src={EnrichmentLeft} alt="Advanced Waterfall Enrichment" />
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default SalesSolutions;