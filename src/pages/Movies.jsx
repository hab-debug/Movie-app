import React, { useState } from "react";
import { Link } from "react-router-dom";
import movies from "../data/MovieData";
import "./Movies.css";

const Movies = () => {
  // Dynamically generate categories from movie data
  const categories = ["All", ...Array.from(new Set(movies.map(movie => movie.category)))];

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const moviesPerPage = 6;

  // Filter movies by selected category
  const filteredMovies = selectedCategory === "All"
    ? movies
    : movies.filter(movie => movie.category === selectedCategory);

  // Pagination logic
  const indexOfLast = currentPage * moviesPerPage;
  const indexOfFirst = indexOfLast - moviesPerPage;
  const currentMovies = filteredMovies.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredMovies.length / moviesPerPage);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="movies-page">
      <h1>Movies</h1>

      {/* CATEGORY FILTERS */}
      <div className="category-filters">
        {categories.map(category => (
          <button
            key={category}
            className={selectedCategory === category ? "active" : ""}
            onClick={() => handleCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* MOVIE GRID */}
      <div className="movies-grid">
        {currentMovies.map(movie => (
          <Link key={movie.id} to={`/movies/${movie.id}`} className="movie-card">
            <img src={movie.image} alt={movie.title}/>
            <div className="movie-info">
              <h3>{movie.title}</h3>
              <p>⭐ {movie.rating}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, idx) => (
          <button
            key={idx + 1}
            className={currentPage === idx + 1 ? "active" : ""}
            onClick={() => handlePageChange(idx + 1)}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Movies;