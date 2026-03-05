import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import movies from "../data/MovieData";
import "./Home.css";

// Filter trending movies for hero carousel
const trendingMovies = movies.filter(movie => movie.category === "Trending");

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % trendingMovies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    setCurrentSlide(prev => (prev - 1 + trendingMovies.length) % trendingMovies.length);
  };

  const handleNext = () => {
    setCurrentSlide(prev => (prev + 1) % trendingMovies.length);
  };

  return (
    <div className="home-page">
      {/* HERO CAROUSEL */}
      <div className="hero-carousel">
        {trendingMovies.map((movie, index) => (
          <div
            key={movie.id}
            className={`hero-slide ${index === currentSlide ? "active" : ""}`}
            style={{ backgroundImage: `url(${movie.image})` }}
          >
            {index === currentSlide && (
              <div className="hero-content">
                <h2>{movie.title}</h2>
                <p>⭐ {movie.rating}</p>
                <p>{movie.description}</p>
                <Link to={`/movies/${movie.id}`} className="watch-btn">Watch Now</Link>
              </div>
            )}
          </div>
        ))}

        {/* Navigation Arrows */}
        <button className="prev-btn" onClick={handlePrev}>‹</button>
        <button className="next-btn" onClick={handleNext}>›</button>
      </div>

      {/* OTHER HOME CONTENT (Optional sections) */}
      <div className="home-info">
        <h2>Welcome to MovieApp</h2>
        <p>Explore the latest movies, trending hits, and your favorite genres all in one place!</p>
      </div>
    </div>
  );
};

export default Home;