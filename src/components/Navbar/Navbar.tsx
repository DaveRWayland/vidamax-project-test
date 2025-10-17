import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '@utils/constants';
import './Navbar.scss';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        {/* Logo Seguros Azteca */}
        <div className="navbar__logo">
          <div className="navbar__logo-icon">
            <svg
              clip-rule="evenodd"
              fill-rule="evenodd"
              stroke-linejoin="round"
              stroke-miterlimit="2"
              viewBox="0 0 230 150"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g fill-rule="nonzero">
                <path
                  d="m159.616 12.968c-9.3 1.6-18.4 3.7-28.9 6.6 8.6 3.2 16 5.6 23.2 8.7 24 10.2 46 22.9 60.4 43.9 5.4 7.8 8.9 16.4 7 26-2 9.7-8.5 16.4-17.8 21-16.8 8.3-35 8.9-53.8 6.9 3.7-1.2 7.4-2.1 11-3.5 12.7-4.8 22.5-12 24.9-25.2 1.5-8.1-.9-15.5-4.9-22.5-9.9-17.4-26.1-29-44-39.1l-.6-.3c-27.3-12.9-18.2-13.2-45.5.3-16.5 8.2-30.641 19.446-40.841 34.146-17.3 24.9-8.119 47.573 23.181 55.473 1.906.3 2.509.692 4.16 1.681-19.4 1-38.4.5-55.3-8.9-18.2-10.1-21.6-27.9-9.4-45.7 10.5-15.3 25.3-26.2 42.1-35.4 11.4-6.2 23.4-11.3 36.1-15.2 1.5-.5 3.4-.4 4.4-2.6-9-2.9-18.2-4.7-27.5-6.4 10.2-1.5 20.4-1.4 30.4.5 10.7 2 21 1.8 31.7-.1 8.821-.966 19.9-1.9 30-.3z"
                  fill="#027450"
                />
                <path
                  d="m147.916 84.368c0 17.5-15.3 31.3-34.7 31.4-20 .1-35.5-13.5-35.5-31.2 0-18 15.2-31.7 34.9-31.7 19.8 0 35.3 13.8 35.3 31.5z"
                  fill="#bd2e1b"
                />
              </g>
            </svg>
          </div>
          <span className="navbar__logo-text">Seguros Azteca</span>
        </div>

        {/* Hamburger Button (Mobile) */}
        <button
          className={`navbar__hamburger ${isMenuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links */}
        <ul className={`navbar__menu ${isMenuOpen ? 'navbar__menu--open' : ''}`}>
          {NAV_ITEMS.map(item => (
            <li key={item.id} className="navbar__item">
              <a
                href={item.path}
                className="navbar__link"
                onClick={e => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
