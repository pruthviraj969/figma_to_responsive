import React from "react";
import "./Testimonials.css";
import { FaStar } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const testimonials = [
  {
    text: `"Reliable Data Sync I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive."`,
    name: "David Fincher",
    role: "On Capterra"
  },
  {
    text: `"My experience with LeadCRM has been excellent. It has streamlined my workflow, improved lead tracking, and made follow-ups more efficient. The responsive customer support is a big plus. Highly recommend it for reliable lead management!"`,
    name: "Lillian Williams",
    role: "On Capterra"
  },
  {
    text: `"Reliable Data Sync I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive."`,
    name: "Michael",
    role: "On Capterra"
  }
];

const Testimonials = () => {
  return (
    <section className="testimonial-section">
      <div className="testimonial-container">

        <div className="testimonial-header">
          <h2>What people are saying about LeadCRM</h2>
          <div className="nav-buttons">
            <button className="nav-btn">
              <FiChevronLeft />
            </button>
            <button className="nav-btn active">
              <FiChevronRight />
            </button>
          </div>
        </div>

        <div className="testimonial-cards">
          {testimonials.map((item, index) => (
            <div key={index} className="testimonial-card">
              <p className="testimonial-text">{item.text}</p>

              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <div className="user-info">
                <div className="avatar"></div>
                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;