const services = [
  {
    title: "Bridal Makeup",
    description:
      "Elegant bridal looks designed to make your special day unforgettable.",
    image: "/images/bridal-makeup.jpeg",
  },
  {
    title: "Celebrity Makeup",
    description:
      "Professional makeup artistry for events, celebrations and special occasions.",
    image: "/images/celebrity-makeup.jpeg",
  },
  {
    title: "Beauty Care",
    description:
      "Personalized beauty treatments designed to refresh, nourish and enhance your natural beauty.",
    image: "/images/beauty-care.jpeg",
  },
  {
    title: "Hair Services",
    description:
      "Professional hair care, styling and extension services tailored to your look.",
    image: "/images/hair-services.jpeg",
  },
  {
    title: "Skin & Facial Care",
    description:
      "Specialized facial and skincare treatments for a fresh, radiant appearance.",
    image: "/images/skin-facial-care.jpeg",
  },
  {
    title: "Professional Training",
    description:
      "Practical beauty and makeup training for aspiring beauty professionals.",
    image: "/images/professional-training.jpeg",
  },
];

function Services() {
  return (
    <section className="services-section" id="services">

      <div className="services-container">

        <div className="services-heading">

          <p className="section-eyebrow">
            WHAT WE OFFER
          </p>

          <h2>
            Beauty made
            <br />
            <em>personal.</em>
          </h2>

          <p>
            Explore our range of beauty, wellness and
            professional training services.
          </p>

        </div>


        <div className="services-grid">

          {services.map((service, index) => (

            <article
              className="service-card"
              key={service.title}
            >

              <div className="service-image">

                <img
                  src={service.image}
                  alt={service.title}
                />

              </div>


              <div className="service-card-content">

                <span className="service-number">
                  0{index + 1}
                </span>

                <h3>
                  {service.title}
                </h3>

                <p>
                  {service.description}
                </p>

                <span className="service-arrow">
                  →
                </span>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;