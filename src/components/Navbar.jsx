function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">

        <a href="#home" className="logo">
          <img
            src="/images/logo.jpeg"
            alt="NAVENAA Ayurvedic Beauty Clinic"
          />
        </a>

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

      </div>
    </header>
  );
}

export default Navbar;