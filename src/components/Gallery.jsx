function Gallery() {
  return (
    <section className="gallery-section" id="gallery">

      <div className="gallery-container">

        <div className="gallery-heading">

          <p className="section-eyebrow">
            OUR WORK
          </p>

          <h2>
            Beauty in
            <br />
            <em>every detail.</em>
          </h2>

          <p>
            A glimpse of the beauty artistry and
            transformations created at NAVENAA.
          </p>

        </div>


        <div className="gallery-grid">

          <div className="gallery-item">

            <img
              src="/images/transformation.png"
              alt="Beauty transformation at NAVENAA Beauty Parlour"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Gallery;