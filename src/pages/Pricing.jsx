import React from "react";
import "./Pricing.css";

const plans = [
  { id: 1, name: "Free", price: "$0", features: ["Access to limited movies", "Basic search", "Limited watchlist"] },
  { id: 2, name: "Standard", price: "$9.99", features: ["Access to all movies", "Advanced search", "Unlimited watchlist"] },
  { id: 3, name: "Premium", price: "$19.99", features: ["All Standard features", "Ad-free experience", "Priority support"] },
];

const Pricing = () => {
  return (
    <div className="pricing-page">
      <h1>Choose Your Plan</h1>
      <div className="pricing-grid">
        {plans.map(plan => (
          <div key={plan.id} className="pricing-card">
            <h2>{plan.name}</h2>
            <p className="price">{plan.price}</p>
            <ul>
              {plan.features.map((feat, index) => (
                <li key={index}>{feat}</li>
              ))}
            </ul>
            <button className="subscribe-btn">Subscribe</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;