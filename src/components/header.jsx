import React, { useState, useEffect, useRef } from 'react';
import './header.css';
import musicFile from '../assets/rawanmusic.mp3';

export default function Header({ currentPage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log(err));
    }
  }, []);

  const navLinks = ['Home', 'About Us', 'Treatments', 'Spa Parties', 'Contact', 'FAQS'];

  return (
    <>
      <audio ref={audioRef} loop>
        <source src={musicFile} />
      </audio>

      <header className={`header${scrolled ? ' headerScrolled' : ''}`}>
        <button className="headerBook" onClick={() => onNavigate('Contact')}>
          Book Now
        </button>

        <div className="headerLogo" onClick={() => onNavigate('Home')}>
          <div className="headerLogoCircle">
            <span className="headerLogoLetter">G</span>
          </div>
          <div className="headerLogoDot" />
        </div>

        <div className="headerRight">
          <span className="headerNavLabel" onClick={() => onNavigate(currentPage)}>
            {currentPage}
          </span>
          <div className="headerDivider" />

          <div className="headerHamburger" onClick={() => setMobileOpen(o => !o)}>
            <span /><span /><span />
          </div>
        </div>
      </header>

      {mobileOpen && (
        <nav className="headerMobileNav">
          {navLinks.map(link => (
            <a
              key={link}
              href="#"
              onClick={e => {
                e.preventDefault();
                onNavigate(link);
                setMobileOpen(false);
              }}
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}