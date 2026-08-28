function Testimonials() {
  const testimonials = [
    {
      text: "A beautiful experience from start to finish. The service was professional and I absolutely loved the final look.",
      name: "Happy Client",
      service: "Beauty Service",
    },
    {
      text: "The attention to detail was amazing. I felt comfortable throughout the entire appointment and loved the result.",
      name: "Happy Client",
      service: "Makeup Service",
    },
    {
      text: "Wonderful service and a lovely atmosphere. Definitely a place I would recommend to friends and family.",
      name: "Happy Client",
      service: "Salon Service",
    },
  ];

  return (
    <section className="testimonials-section" id="reviews">
      <div className="testimonials-container">

        <div className="testimonials-heading">
          <p className="section-eyebrow">
            CLIENT LOVE
          </p>

          <h2>
            Words from
            <br />
            <em>our clients.</em>
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <article
              className="testimonial-card"
              key={index}
            >
              <div className="testimonial-stars">
                ★ ★ ★ ★ ★
              </div>

              <p className="testimonial-text">
                “{testimonial.text}”
              </p>

              <div className="testimonial-author">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.service}</span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;