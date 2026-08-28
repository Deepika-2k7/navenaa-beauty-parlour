import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* MOBILE MENU BUTTON */}
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>


        {/* LOGO */}
        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
        >
          <img
            src="/images/logo.jpeg"
            alt="NAVENAA Ayurvedic Beauty Clinic"
          />
        </a>


        {/* DESKTOP NAVIGATION */}
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#reviews">Reviews</a>

          <a
            href="https://wa.me/919487246772?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20NAVENAA%20Beauty%20Parlour."
            target="_blank"
            rel="noopener noreferrer"
            className="nav-book"
          >
            Book Appointment
          </a>
        </nav>


        {/* MOBILE NAVIGATION */}
        <nav className={`mobile-nav ${menuOpen ? "open" : ""}`}>

          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#services" onClick={closeMenu}>
            Services
          </a>

          <a href="#gallery" onClick={closeMenu}>
            Gallery
          </a>

          <a href="#reviews" onClick={closeMenu}>
            Reviews
          </a>

          <a
            href="https://wa.me/919487246772?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20NAVENAA%20Beauty%20Parlour."
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-book"
            onClick={closeMenu}
          >
            Book Appointment
          </a>

        </nav>

      </div>
    </header>
  );
}

export default Navbar;