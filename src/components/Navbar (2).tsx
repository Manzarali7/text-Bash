import React from 'react';

export const Navbar = () => {
  return (
    <header>
      <div className="container nav-content">
        <a href="/" className="logo">
          <img 
            src="/images/loyalty-guarantee.png" 
            alt="Texas Master Plumber" 
            style={{ maxHeight: '60px', width: 'auto', objectFit: 'contain', mixBlendMode: 'multiply', filter: 'contrast(1.1)' }}
          />
        </a>
        <nav className="nav-links">
          <div className="nav-item">
            <a href="/">Home</a>
          </div>
          <div className="nav-item">
            <a href="#">Plumbing</a>
            <div className="dropdown">
              <a href="/services/water-leak-repair.html">Water Leak Repair</a>
              <a href="/services/faucets-sinks.html">Faucets & Sinks</a>
              <a href="/services/toilets.html">Toilet Trouble</a>
              <a href="/services/showers-baths.html">Shower & Bath</a>
            </div>
          </div>
          <div className="nav-item">
            <a href="#">Drains</a>
            <div className="dropdown">
              <a href="/services/drains.html">Drain Cleaning</a>
              <a href="/services/sewer-replacement.html">Sewer Replacement</a>
            </div>
          </div>
          <div className="nav-item">
            <a href="#">Water Heaters</a>
            <div className="dropdown">
              <a href="/specials/water-heater-installations.html">Installation</a>
              <a href="/services/water-heaters.html">Repairs</a>
              <a href="/services/water-heaters.html#brands">Preferred Brands</a>
            </div>
          </div>
          <div className="nav-item">
            <a href="/services/gas-lines.html">Gas</a>
          </div>
          <div className="nav-item">
            <a href="#">Specials</a>
            <div className="dropdown">
              <a href="/specials/garbage-disposal.html">Garbage Disposal</a>
            </div>
          </div>
          <div className="nav-item">
            <a href="/vlog.html">VLOG</a>
          </div>
        </nav>
        <a href="tel:8327369561" className="btn btn-primary">(832) 736-9561</a>
      </div>
    </header>
  );
};
