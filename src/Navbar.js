import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import logo from './logo.jpg';
import logoSmall from './logo-small.png';
import { Menu, X } from 'lucide-react'; // íconos del menú hamburguesa

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      {/* Logo grande (visible en escritorio y móvil) */}
      <img src={logo} className="App-logo" alt="logo" />

      {/* Logo pequeño (solo visible en móvil si quieres usarlo en el centro) */}
      <img src={logoSmall} className="App-logo-small-phone" alt="logo" />

      {/* Ícono del menú (solo en móvil) */}
      <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? <X size={28} color="white" /> : <Menu size={28} color="white" />}
      </div>

      {/* Enlaces del menú */}
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <li>
          <NavLink to="/agenda" className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setMenuOpen(false)}>
            Agenda
          </NavLink>
        </li>
        <li>
          <NavLink to="/pacientes" className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setMenuOpen(false)}>
            Pacientes
          </NavLink>
        </li>
        <li>
          <NavLink to="/contacto" className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setMenuOpen(false)}>
            Contacto
          </NavLink>
        </li>
        <li>
          <NavLink to="/acerca" className={({ isActive }) => (isActive ? 'active' : '')} onClick={() => setMenuOpen(false)}>
            Acerca de
          </NavLink>
        </li>
      </ul>

      <img src={logoSmall} className="App-logo-small" alt="logo" />
    </nav>
  );
}

export default Navbar;
