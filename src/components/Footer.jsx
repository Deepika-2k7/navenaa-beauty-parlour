function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <a href="#home" className="footer-logo">
            NAVENAA
          </a>

          <p>
            Beauty • Style • Confidence
          </p>

        </div>


        <div className="footer-links">

          <div className="footer-column">

            <span className="footer-title">
              EXPLORE
            </span>

            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>

          </div>


          <div className="footer-column">

            <span className="footer-title">
              CONNECT
            </span>

            <a href="#reviews">Reviews</a>
            <a href="#appointment">Appointment</a>
            <a href="#contact">Contact</a>

          </div>

        </div>

      </div>


      <div className="footer-bottom">

        <p>
          © 2026 NAVENAA Beauty Parlour. All rights reserved.
        </p>

        <p>
          Designed with elegance.
        </p>

      </div>

    </footer>
  );
}

export default Footer;