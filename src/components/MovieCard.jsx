import { Link } from "react-router-dom";

function MovieCard({ movie }) { 
  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="movie-card">
        <img
        className="movie-poster"
        className="bg-gray-800"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <h3>{movie.title}</h3>
      </div>
    </Link>
  );
}
export default MovieCard