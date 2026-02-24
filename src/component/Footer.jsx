import React from "react";
import "./Footer.css";
import { FaFacebookF, FaXTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import { FaEnvelope, FaPhoneAlt, FaQuestionCircle } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* Column 1 */}
        <div className="footer-col">
          <div className="logo">
            <div className="logo-box">LC</div>
            <span>LEADCRM.IO</span>
          </div>

          <p className="desc">
            LeadCRM is LinkedIn integration tool for your CRM.
          </p>

          <div className="socials">
            <div className="icon"><FaFacebookF /></div>
            <div className="icon"><FaXTwitter /></div>
            <div className="icon"><FaLinkedinIn /></div>
            <div className="icon"><FaInstagram /></div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>Integrations</h4>
          <ul>
            <li>HubSpot</li>
            <li>Salesforce</li>
            <li>Pipedrive</li>
            <li>
              Close.io <span className="badge">Coming Soon</span>
            </li>
            <li>
              Insightly <span className="badge">Coming Soon</span>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>Alternative</h4>
          <ul>
            <li>Surfe VS LeadCRM</li>
            <li>Linkmatch Alternative</li>
          </ul>

          <h4 className="mt">Legal</h4>
          <ul>
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul className="contact">
            <li><FaEnvelope /> support@leadcrm.io</li>
            <li><FaPhoneAlt /> +1 231-538-7466</li>
            <li><FaQuestionCircle /> Help Center</li>
          </ul>

          <div className="chrome-btn">
            Available in <strong>Chrome</strong>
          </div>
        </div>

      </div>

      {/* Disclaimer */}
      <div className="disclaimer">
        Disclaimer : LeadCRM is not endorsed or certified by LinkedIn.
        All LinkedIn(tm) logos and trademarks displayed on this tool are property of LinkedIn.
        LeadCRM is distributed AS IS. Your use of LeadCRM is at your own risk.
      </div>

      <div className="copyright">
        Copyright © 2025 LeadCRM. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;