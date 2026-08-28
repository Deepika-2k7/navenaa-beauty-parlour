function Appointment() {
  return (
    <section className="appointment-section" id="appointment">

      <div className="appointment-container">

        <div className="appointment-content">

          <p className="section-eyebrow">
            YOUR BEAUTY MOMENT
          </p>

          <h2>
            Ready to feel
            <br />
            <em>beautiful?</em>
          </h2>

          <p className="appointment-description">
            Take a moment for yourself. Book your appointment
            and let us create a beauty experience made just for you.
          </p>

          <a
            href="https://wa.me/919487246772?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20NAVENAA%20Beauty%20Parlour."
            target="_blank"
            rel="noopener noreferrer"
            className="appointment-button"
          >
            Book Your Appointment
            <span>↗</span>
          </a>

        </div>


        <div className="appointment-visual">

          <img
            src="/images/poster.jpeg"
            alt="NAVENAA Beauty Parlour promotional poster"
          />

        </div>


        <div className="appointment-side">

          <div className="appointment-line"></div>

          <p>
            Personalized beauty services,
            thoughtful care and an experience
            designed around you.
          </p>

          <span className="appointment-note">
            NAVENAA BEAUTY PARLOUR
          </span>

        </div>

      </div>

    </section>
  );
}

export default Appointment;