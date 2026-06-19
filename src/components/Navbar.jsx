import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-xl font-bold flex items-center gap-2 hover:text-gray-200"
        >
          🏫 Campus Club Finder
        </Link>

        <div className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "font-bold underline" : ""
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/clubs"
            className={({ isActive }) =>
              isActive ? "font-bold underline" : ""
            }
          >
            Clubs
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "font-bold underline" : ""
            }
          >
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
