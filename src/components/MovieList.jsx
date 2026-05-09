import React from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies, onMovieClick }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={() => onMovieClick(movie.id)}
        />
      ))}
    </div>
  );
}

export default MovieList;