import React from "react";
import "./App.css";
import ComparisonSection from "./component/ComparisonSection";
import HowItWorks from "./component/HowItWorks";
import Testimonials from "./component/Testimonials";
import SalesSolutions from "./component/SalesSolutions";
import SupportedCRM from "./component/SupportedCRM";
import JoinProfessionals from "./component/JoinProfessionals";
import Footer from "./component/Footer";
import JoinCTA from "./component/JoinCTA";
import Navbar from "./component/Navbar";
import HeroSection from "./component/HeroSection";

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


export default App;
