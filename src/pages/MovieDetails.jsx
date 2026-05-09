import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
// import axios from "axios";
import { getMovieDetails } from "../services/GlobalApi";

function MovieDetails() {
  const { id } = useParams(); // get movie id
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    (getMovieDetails(id))
      .then(res => setMovie(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      
      <h1>{movie.title}</h1>

      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        style={{ width: "300px" }}
      />

      <p><strong>Rating:</strong> ⭐ {movie.vote_average}</p>
      <p><strong>Release Date:</strong> {movie.release_date}</p>
      <p><strong>Overview:</strong> {movie.overview}</p>

    </div>
  );
}

export default MovieDetails;