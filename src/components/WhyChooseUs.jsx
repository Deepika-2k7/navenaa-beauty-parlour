function WhyChooseUs() {
  const reasons = [
    {
      number: "01",
      title: "Personalized Care",
      text: "Every beauty experience is tailored to your individual style, needs and preferences.",
      image: "/images/personalised-care.jpg",
    },
    {
      number: "02",
      title: "Professional Expertise",
      text: "Dedicated beauty professionals focused on delivering elegant and detailed results.",
      image: "/images/professional-expertise.jpg",
    },
    {
      number: "03",
      title: "Quality Products",
      text: "Carefully selected beauty products to provide a refined and comfortable experience.",
      image: "/images/quality-products.jpg",
    },
    {
      number: "04",
      title: "Attention to Detail",
      text: "From consultation to final look, every detail receives thoughtful attention.",
      image: "/images/attention-to-detail.jpg",
    },
  ];

  return (
    <section className="why-section" id="why-us">

      <div className="why-container">

        <div className="why-heading">

          <p className="section-eyebrow">
            WHY NAVENAA
          </p>

          <h2>
            More than
            <br />
            <em>just beauty.</em>
          </h2>

          <p>
            We believe beauty is personal. Our goal is to
            create an experience that makes you feel
            confident, comfortable and beautifully yourself.
          </p>

        </div>


        <div className="why-grid">

          {reasons.map((reason) => (

            <div
              className="why-card"
              key={reason.number}
            >

              <div className="why-image">
                <img
                  src={reason.image}
                  alt={reason.title}
                />
              </div>

              <div className="why-card-content">

                <span className="why-number">
                  {reason.number}
                </span>

                <h3>
                  {reason.title}
                </h3>

                <p>
                  {reason.text}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;