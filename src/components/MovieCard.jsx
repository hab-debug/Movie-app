// src/components/MovieCard.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="movie-card">
      <div className="image-container">
        <img src={movie.image} alt={movie.title} />
        <div className="overlay">
          <button
            className={`favorite-btn ${isFavorite ? "active" : ""}`}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            {isFavorite ? "★" : "☆"}
          </button>
          <Link to={`/movies/${movie.id}`} className="details-btn">
            View Details
          </Link>
        </div>
      </div>
      <h3>{movie.title}</h3>
      <p>{movie.genre} | ({movie.year})</p>
      <p>Rating: {movie.rating}</p>
    </div>
  );
};

export default MovieCard;