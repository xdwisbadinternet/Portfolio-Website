import React from 'react';
import { NavLink } from 'react-router-dom';

class Navbar extends React.Component {
  render() {
    return (
        <nav className="navbar">
            <h1>My Portfolio</h1>
            <ul>
                <li><NavLink className="nav-link" to="/">Home</NavLink></li>
                <li><NavLink className="nav-link" to="/about">About</NavLink></li>
                <li><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
                <li><NavLink className="nav-link" to="/projects">Projects</NavLink></li>
            </ul>
        </nav>
    );
    }
}

export default Navbar;