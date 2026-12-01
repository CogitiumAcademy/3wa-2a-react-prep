import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        Accueil
      </NavLink>

      <NavLink
        to="/destinations"
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        Destinations
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive ? "nav-link active" : "nav-link"
        }
      >
        À propos
      </NavLink>
    </nav>
  );
};

export default Navbar;