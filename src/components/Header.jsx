import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <h1>Милана Ярметовна</h1>
            <p>Эксперт по ламинированию</p>
          </Link>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <NavLink to="/" className="nav-link" onClick={closeMenu}>
              Главная
            </NavLink>
            <NavLink to="/services" className="nav-link" onClick={closeMenu}>
              Услуги
            </NavLink>
            <NavLink to="/pricing" className="nav-link" onClick={closeMenu}>
              Цены
            </NavLink>
            <NavLink to="/gallery" className="nav-link" onClick={closeMenu}>
              Галерея
            </NavLink>
            <NavLink to="/about" className="nav-link" onClick={closeMenu}>
              О мастере
            </NavLink>
            <NavLink to="/contacts" className="nav-link" onClick={closeMenu}>
              Контакты
            </NavLink>
            <NavLink to="/booking" className="nav-link nav-link-cta" onClick={closeMenu}>
              Записаться
            </NavLink>
          </nav>

          <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

