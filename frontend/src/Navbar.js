import React from "react";
import { Link } from "react-router-dom";


function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">AgriAdapt</h2>
      <ul className="nav-links">
        
        <li><Link to="/adaptation">Adaptation</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
