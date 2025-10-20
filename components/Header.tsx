
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MenuIcon } from './icons/MenuIcon';
import { CloseIcon } from './icons/CloseIcon';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/labs', label: 'Labs' },
  { path: '/consultancy', label: 'AI Consultancy' },
  { path: '/contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const NavItem: React.FC<{ path: string; label: string }> = ({ path, label }) => (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `relative text-sm font-medium transition-colors duration-300 ${
          isActive ? 'text-brand-accent' : 'text-brand-light hover:text-brand-accent'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {label}
          {isActive && (
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-accent"></span>
          )}
        </>
      )}
    </NavLink>
  );

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-dark/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-xl font-bold tracking-wider text-brand-light">
          STUDIO<span className="text-brand-accent">.AI</span>
        </NavLink>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavItem key={link.path} {...link} />
          ))}
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-brand-dark/95 backdrop-blur-sm animate-fade-in">
          <nav className="flex flex-col items-center space-y-6 py-8">
            {navLinks.map((link) => (
              <NavItem key={link.path} {...link} />
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
