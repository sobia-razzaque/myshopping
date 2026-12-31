 
function Hero() {
  return (
    <section className="hero-banner">
      <img
        src="/girl-pic.png"
        alt="hero-banner"
        className="hero-banner-img"
      />

      <div className="hero-content">
        <h2>DISCOVER YOUR STYLE</h2>
        <p>Find your perfect fashion collection</p>

        <button
          className="btn2"
          onClick={() => {
            document.getElementById("products").scrollIntoView({
              behavior: "smooth"
            });
          }}
        >
          SHOP NOW
        </button>
      </div>
    </section>
  );
}

export default Hero;
