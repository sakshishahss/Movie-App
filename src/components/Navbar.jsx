import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) =>
     isActive ? "text-pink-500 font-bold"
      : "text-green-300 hover:text-white";

  return (
    <nav className="flex justify-between p-3 bg-[#111] text-white shadow-md sticky top-0 z-50 gap-5">
      
      <h2 className="text-2xl font-bold tracking-wide">
        🎬 MovieApp
      </h2>

      <div className="flex gap-5">
        <NavLink to="/" className={linkStyle}>
          Home
        </NavLink>

        <NavLink to="/popular" className={linkStyle}>
          Popular
        </NavLink>

        <NavLink to="/productionhouse" className={linkStyle}>
          ProductionHouse
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;