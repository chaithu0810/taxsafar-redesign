function App() {
  return (
    <>
      {/* Top Bar */}
      <div className="topbar">
        <span>📧 support@taxsafar.com</span>
        <span>📞 +91 97848 18899</span>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">TaxSafar</h2>

        <ul className="nav-links">
          <li>Home</li>
          <li>Services</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <button className="nav-btn">Get Started</button>
      </nav>

      {/* Hero */}
      <section className="hero">
  <div className="hero-left">
    <span className="badge">🚀 Trusted by 10,000+ Clients</span>

    <h1>
      Grow Your Business With Smart
      <span className="highlight"> Tax Solutions</span>
    </h1>

    <p>
      GST Filing, Income Tax Returns, Company Registration,
      Accounting & Legal Services — all in one place.
    </p>

    <div className="hero-buttons">
      <button className="primary-btn">Get Started</button>
      <button className="secondary-btn">Free Consultation</button>
    </div>
  </div>

  <div className="hero-right">
    <div className="glass-card">
      <h3>99%</h3>
      <p>Success Rate</p>
    </div>

    <div className="glass-card">
      <h3>24/7</h3>
      <p>Support</p>
    </div>

    <div className="glass-card">
      <h3>₹0 Hidden</h3>
      <p>Transparent Pricing</p>
    </div>
  </div>
</section>

      {/* Services */}
      <section className="services">
        <h2>Our Services</h2>

        <div className="cards">
          <div className="card">
            <h3>Return Filing</h3>
            <p>GST, Income Tax, TDS and more.</p>
          </div>

          <div className="card">
            <h3>GST Registration</h3>
            <p>Quick GST registration & filing support.</p>
          </div>

          <div className="card">
            <h3>Virtual Accounting</h3>
            <p>Cloud bookkeeping & monthly reports.</p>
          </div>

          <div className="card">
            <h3>Loan Assistance</h3>
            <p>Business, Home, Personal loan guidance.</p>
          </div>

          <div className="card">
            <h3>Legal Compliance</h3>
            <p>Trademark, MSME, startup registrations.</p>
          </div>

          <div className="card">
            <h3>Financial Planning</h3>
            <p>Tax-efficient investments & advisory.</p>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="why">
        <h2>Why Choose TaxSafar?</h2>

        <div className="why-grid">
          <div className="why-box">✔ Trusted Experts</div>
          <div className="why-box">✔ Affordable Pricing</div>
          <div className="why-box">✔ Fast Process</div>
          <div className="why-box">✔ 24/7 Support</div>
        </div>
      </section>

      <section className="testimonials">
  <h2>What Clients Say</h2>

  <div className="cards">
    <div className="card">
      <p>"Excellent support and fast GST filing."</p>
      <h4>- Rahul</h4>
    </div>

    <div className="card">
      <p>"Best platform for startup registration."</p>
      <h4>- Priya</h4>
    </div>

    <div className="card">
      <p>"Very professional and affordable."</p>
      <h4>- Arjun</h4>
    </div>
  </div>
</section>

      {/* CTA */}
      <section className="cta">
        <h2>Need Professional Help?</h2>
        <p>Talk to our experts and grow your business stress-free.</p>
        <button className="primary-btn">Contact Us</button>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-grid">
          <div>
            <h3>TaxSafar</h3>
            <p>support@taxsafar.com</p>
          </div>

          <div>
            <h4>Services</h4>
            <p>GST Filing</p>
            <p>IT Returns</p>
            <p>Accounting</p>
          </div>

          <div>
            <h4>Company</h4>
            <p>About</p>
            <p>Blogs</p>
            <p>FAQ</p>
          </div>

          <div>
            <h4>Support</h4>
            <p>Privacy Policy</p>
            <p>Terms</p>
            <p>Help</p>
          </div>
        </div>

        <p className="copy">© 2026 TaxSafar. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;