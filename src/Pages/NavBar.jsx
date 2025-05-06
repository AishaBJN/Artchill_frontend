import React from 'react';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-logo">Artchill</h1>
        <div className="navbar-links">
          <a href="/home" className="navbar-link">Home</a>
          <a href="/drawings" className="navbar-link">My Gallery</a>
          <a href="/notes" className="navbar-link">My Notes</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;