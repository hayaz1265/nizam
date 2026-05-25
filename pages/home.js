export function renderHome() {
  return `
    <section class="hero-section" id="home">
      <div class="hero-content">
        <h1>Experience the Authentic Taste of Kerala</h1>
        <p>Premium Kerala Cuisine & Malabar Specials right here in Chennai.</p>
        <a href="#" class="cta-button pulse-glow" data-route="menu">Explore Menu</a>
      </div>
      <div class="hero-visual">
        <img src="/kerala_biryani.png" alt="Malabar Chicken Biryani" class="floating-dish" style="border-radius: 50%; width: 400px; height: 400px; object-fit: cover; box-shadow: 0 0 40px rgba(232, 163, 23, 0.4);" />
      </div>
    </section>
  `;
}
