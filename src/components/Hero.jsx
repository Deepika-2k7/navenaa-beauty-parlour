function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="eyebrow">
          BEAUTY • STYLE • CONFIDENCE
        </p>

        <h1>
          Your Beauty,
          <br />
          <em>Our Passion.</em>
        </h1>

        <p className="hero-description">
          Discover personalized beauty experiences crafted
          to make you feel confident, radiant and beautiful.
        </p>

        <div className="hero-buttons">

          <a
            href="https://wa.me/919487246772?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20NAVENAA%20Beauty%20Parlour."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Book Appointment
          </a>

          <a
            href="#services"
            className="btn-secondary"
          >
            Explore Services
          </a>

        </div>

      </div>


      <div className="hero-image-wrapper">

        <img
          src="/images/hero.jpg"
          alt="NAVENAA Beauty Parlour"
          className="hero-image"
        />

      </div>

    </section>
  );
}

export default Hero;