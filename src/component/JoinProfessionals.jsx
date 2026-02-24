import React, { useEffect, useState } from "react";
import "./JoinProfessionals.css";
import { FaArrowRight, FaRegClock, FaRegCreditCard } from "react-icons/fa";

const JoinProfessionals = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className={`floating-cta-section ${isVisible ? "show" : ""}`}>
      <div className="floating-cta-container">
        <div className="floating-cta-card">
          <div className="cta-left">
            <div className="avatars" aria-hidden="true">
              <span className="avatar avatar-one"></span>
              <span className="avatar avatar-two"></span>
              <span className="avatar avatar-three"></span>
            </div>
            <h2>Join with our Thousands of professionals Now !</h2>
          </div>

          <button className="cta-button">
            Get a Free Trial Now!
            <FaArrowRight />
          </button>
        </div>

        <div className="benefits-row">
          <div className="benefit-item">
            <FaRegCreditCard />
            <span>
              <strong>No Credit Card</strong> Required
            </span>
          </div>

          <div className="benefit-item">
            <FaRegClock />
            <span>
              <strong>14 Days Free</strong> Trial
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinProfessionals;
