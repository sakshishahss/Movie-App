import React, { useEffect, useState } from "react";
import { getPopularMovies } from "../services/GlobalApi";

function Popular() {
  const [popular, setPopular] = useState([]);

  useEffect(() => {
    getPopularMovies().then((res) => {
      setPopular(res.data.results);
    });
  }, []);

  return (
    <div style={{ background: "#111", minHeight: "100vh", color: "white", padding: "20px" }}>
      <h2>🔥 Popular Movies</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
        {popular.map((movie) => (
          <div key={movie.id}>
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h4>{movie.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Popular;