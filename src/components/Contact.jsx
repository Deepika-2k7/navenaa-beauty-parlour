function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">

          <p className="section-eyebrow">
            VISIT US
          </p>

          <h2>
            Let's create
            <br />
            <em>something beautiful.</em>
          </h2>

          <p className="contact-intro">
            Have a question or ready to book your beauty
            appointment? Get in touch with us and let us
            take care of the rest.
          </p>

        </div>


        <div className="contact-grid">

          {/* CONTACT DETAILS */}

          <div className="contact-details">

            <div className="contact-item">
              <span className="contact-label">
                ADDRESS
              </span>

              <p>
                No. 13, Swami Sannathi Street,
                <br />
                Tirunelveli Town - 627 006.
              </p>
            </div>


            <div className="contact-item">
              <span className="contact-label">
                PHONE
              </span>

              <p>
                +91 94872 46772
                <br />
                +91 93441 05072
              </p>
            </div>


            <div className="contact-item">
              <span className="contact-label">
                EMAIL
              </span>

              <p>
                navenaabeauty@gmail.com
              </p>
            </div>


            <div className="contact-item">
              <span className="contact-label">
                PROPRIETOR
              </span>

              <p>
                Dr. S. SelvaKumari
                <br />
                B.Com., D.Cop.,
              </p>
            </div>


            <div className="contact-item">
              <span className="contact-label">
                OPENING HOURS
              </span>

              <p>
                Monday – Saturday
                <br />
                9:00 AM – 8:00 PM
                <br />
                Sunday – Holiday
              </p>
            </div>


            <a
  href="https://wa.me/919487246772?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20NAVENAA%20Beauty%20Parlour."
  target="_blank"
  rel="noopener noreferrer"
  className="contact-button"
>
  Book Appointment
  <span>↗</span>
</a>

          </div>


          {/* GOOGLE MAP */}

          <a
            href="https://maps.app.goo.gl/Bja8xghfZJLdh2se7"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-map"
            aria-label="Open NAVENAA Beauty Parlour location in Google Maps"
          >

            <div className="map-placeholder">

              <div className="map-pin">
                +
              </div>

              <p>
                NAVENAA BEAUTY PARLOUR
              </p>

              <span>
                OPEN IN GOOGLE MAPS ↗
              </span>

            </div>

          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;