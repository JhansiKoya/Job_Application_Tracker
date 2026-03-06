import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Job Application Tracker</h2>
<div className="nav-links">
      <Link to="/">Dashboard</Link>
      <Link to="/add">Add Job</Link>
      <Link to="/interviews">Interviews</Link>
      </div>
    </nav>
  );
}

export default Navbar;