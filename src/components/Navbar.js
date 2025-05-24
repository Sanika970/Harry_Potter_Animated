import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar-container">
      <nav className="image-navbar">
        <Link to="/" className="nav-image-link">
          <img src="s.png" alt="slytherin" />
        </Link>
        <Link to="/gryffindor" className="nav-image-link">
          <img src="g.png" alt="gryffindor" />
        </Link>
        <Link to="/hufflepuff" className="nav-image-link">
          <img src="h.png" alt="hufflepuff" />
        </Link>
        <Link to="/ravenclaw" className="nav-image-link">
          <img src="r.png" alt="ravenclaw" />
        </Link>
      </nav>
    </div>
  );
}

export default Navbar;
