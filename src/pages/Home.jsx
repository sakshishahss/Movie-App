import React, { useEffect, useState } from "react";
// import axios from "axios";
import { getPopularMovies, getTopRatedMovies, getTrendingMovies } from "../services/GlobalApi";
import "./Home.css";
import MovieSlider from "../components/MovieSlider";
function Home() {
  const [movies, setMovies] = useState([]);
  const [popular, setPopular] = useState([])
  const [topRated, setTopRated] = useState([])

  useEffect(() => {
    (getTrendingMovies()).then((res) => {
      // console.log(res.data)
      setMovies(res.data.results);
      console.log(res.data.results)
    });
    (getPopularMovies()).then((res)=>{
      setPopular(res.data.results)
    });
    (getTopRatedMovies()).then((res)=>{
      setTopRated(res.data.results)
    });
  }, []);

  return (
    <div>
      <div className="bg-slate-900 min-h-screen">

    <h2 className="text-white text-xl p-4">
      🔥 Popular
    </h2>
    <MovieSlider  movies={popular} />
  {/* </div> */}
   
   {/* <div className="bg-slate-900 min-h-screen"> */}

    <h2 className="text-white text-xl p-4">
      🔥 TopRated
    </h2>

    <MovieSlider movies={topRated} />

  </div>
  
      <h1 className="text-white bg-black text-xl p-4">🔥 Trending Movies</h1>
      <div className="movie-grid">
      { movies.map((movie) => (
        <div key={movie.id}>
           <img 
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="movie-poster"
            />
          <h3>{movie.title}</h3>
        </div>
      ))}
    </div>
    </div>
  );
}
export default Home;