import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import movies from "../data/MovieData";
import { WatchlistContext } from "../context/WatchlistContext";
import "./MovieDetails.css";

const MovieDetails = () => {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));
  const { watchlist, addToWatchlist, removeFromWatchlist } = useContext(WatchlistContext);

  if (!movie) {
    return <p>Movie not found.</p>;
  }

  const isInWatchlist = watchlist.some(m => m.id === movie.id);

  // Related movies: same category, exclude current movie
  const relatedMovies = movies.filter(m => m.category === movie.category && m.id !== movie.id).slice(0, 4);

  return (
    <div className="movie-details-page">
      <div className="movie-hero" style={{ backgroundImage: `url(${movie.image})` }}>
        <div className="movie-hero-content">
          <h1>{movie.title}</h1>
          <p>⭐ {movie.rating}</p>
          <p>{movie.description}</p>
          <button
            onClick={() => isInWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie)}
            className="watchlist-btn"
          >
            {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
        </div>
      </div>

      {/* RELATED MOVIES */}
      <div className="related-movies">
        <h2>Related {movie.category} Movies</h2>
        <div className="related-grid">
          {relatedMovies.map(rm => (
            <Link key={rm.id} to={`/movies/${rm.id}`} className="related-card">
              <img src={rm.image} alt={rm.title}/>
              <h4>{rm.title}</h4>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;