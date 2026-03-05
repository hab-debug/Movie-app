import React from "react";
import { Link } from "react-router-dom";
import movies from "../data/MovieData";
import "./Trending.css";

const Trending = () => {
  const trendingMovies = movies.filter(m => m.category === "Trending");

  return (
    <div className="trending-page">
      <h1>Trending Movies</h1>
      <div className="trending-grid">
        {trendingMovies.map(movie => (
          <Link key={movie.id} to={`/movies/${movie.id}`} className="trending-card">
            <img src={movie.image} alt={movie.title}/>
            <div className="trending-info">
              <h3>{movie.title}</h3>
              <p>⭐ {movie.rating}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Trending;