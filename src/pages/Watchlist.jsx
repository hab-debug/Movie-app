import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { WatchlistContext } from "../context/WatchlistContext";
import "./Watchlist.css";

const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useContext(WatchlistContext);

  if (watchlist.length === 0) {
    return (
      <div className="watchlist-page">
        <h1>Your Watchlist is Empty 😔</h1>
        <p>Go explore movies and add them to your watchlist!</p>
        <Link to="/movies">
          <button className="explore-btn">Explore Movies</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="watchlist-page">
      <h1>Your Watchlist</h1>
      <div className="watchlist-grid">
        {watchlist.map((movie) => (
          <div key={movie.id} className="watchlist-card">
            <img src={movie.image} alt={movie.title} />
            <div className="watchlist-info">
              <h3>{movie.title}</h3>
              <p>⭐ {movie.rating}</p>
              <button className="remove-btn" onClick={() => removeFromWatchlist(movie.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Watchlist;