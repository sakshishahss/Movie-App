import React from "react";
import "./MovieSlider.css";

function MovieSlider({ movies }) {
  return (
    <div className="slider-container">
      <div className="slider">
        {movies?.map((movie) => (
          <div className="slider-card" key={movie.id}>
            <img
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              alt={movie.title}
            /> 
            <p>{movie.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieSlider;