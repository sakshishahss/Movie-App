import axios from "axios";
// const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_KEY = '05ac694cfb98d5a8a444aa2bd39e4d7c'
const BASE_URL = "https://api.themoviedb.org/3";

// const movieGenreBaseURL = ''

// Trending Movies
export const getTrendingMovies = () =>{
   return axios.get(
    `${BASE_URL}/trending/movie/day?api_key=${API_KEY}`
  );
}

// Popular Movies
export const getPopularMovies = () =>
  axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);

export const getMovieDetails = (id) => {
  return axios.get(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
};

export const getTopRatedMovies = () =>
  axios.get(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`);