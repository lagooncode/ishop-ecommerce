const Header = () => {
  return (
    <section className="top-banner">
      <img
        src="/assets/hero-banner.jpg"
        alt="Woman with a phone"
        className="img-portrait"
      />
      <img
        src="/assets/hero-banner.jpg"
        alt="Woman with a phone"
        className="img-landscape"
      />
      <article>
        <h1>The future of Apple, in the palm of your hand.</h1>
        <a href="#products" className="cta-button">Shop Now</a>
      </article>
    </section>
  );
};

export default Header;
