
import { NavLink } from "react-router";
import "../../styles/Navbar.css";

function Navbar() {
    return (
        <nav className="site-navbar">
            <NavLink
                to="/"
                end
                className={({ isActive }) =>
                    isActive ? "site-nav-link active" : "site-nav-link"
                }
            >
                Inicio
            </NavLink>

            <NavLink
                to="/reservations"
                className={({ isActive }) =>
                    isActive ? "site-nav-link active" : "site-nav-link"
                }
            >
                Reservas
            </NavLink>

            <NavLink
                to="/profile"
                className={({ isActive }) =>
                    isActive ? "site-nav-link active" : "site-nav-link"
                }
            >
                Perfil
            </NavLink>
        </nav>
    );
}

export default Navbar;
