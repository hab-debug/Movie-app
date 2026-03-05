import React from "react";
import "./About.css";
import aboutBanner from "../assets/about-banner.jpg";

const About = () => {
  return (
    <div className="about-page">

      {/* HERO BANNER */}
      <section className="about-hero" style={{backgroundImage: `url(${aboutBanner})`}}>
        <div className="hero-overlay">
          <h1>About MovieApp</h1>
          <p>Your ultimate destination for discovering movies, building watchlists, and enjoying streaming like never before.</p>
        </div>
      </section>

      {/* ABOUT INFO */}
      <section className="about-info">
        <div className="info-container">
          <h2>Our Mission</h2>
          <p>We aim to provide a seamless movie discovery experience with interactive features, responsive design, and a modern, visually engaging interface.</p>

          <h2>What We Offer</h2>
          <ul>
            <li>Explore trending and popular movies</li>
            <li>Build personalized watchlists</li>
            <li>Interactive movie details pages</li>
            <li>Responsive and modern UI</li>
          </ul>
        </div>
      </section>

    </div>
  );
};

export default About;