import {  Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Popular from "./pages/Popular";
// import Favorites from "./pages/Favorites";
import MovieDetails from "./pages/MovieDetails";
import ProductionHouse from "./components/ProductionHouse";
// import MovieDetails from "./pages/MovieDetails";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";

function App() {
  return (
    <>
        <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/popular" element={<Popular/>} />
        <Route path="/movie/:id" element={<MovieDetails/>} />
        <Route path="productionhouse" element={<ProductionHouse/>} />
      </Routes>
      </>
  );
}

export default App;