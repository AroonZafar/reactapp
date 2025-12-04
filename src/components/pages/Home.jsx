import { Link } from 'react-router-dom'
import './Home.css'

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to ChickoFlame</h1>
          <p className="hero-subtitle">Spicy. Juicy. Absolutely Flame!</p>
          <Link to="/menu" className="cta-button">
            Explore Our Menu
          </Link>
        </div>
        <div className="hero-background">
          <div className="flame flame1"></div>
          <div className="flame flame2"></div>
          <div className="flame flame3"></div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="featured-section">
        <h2 className="section-title">Our Specialties</h2>
        <div className="featured-grid">
          <div className="featured-card">
            <div className="card-icon">🍗</div>
            <h3>Flame Grilled Chicken</h3>
            <p>Perfectly grilled to crispy perfection with our signature spice blend.</p>
          </div>

          <div className="featured-card">
            <div className="card-icon">🌶️</div>
            <h3>Spicy Wings</h3>
            <p>Saucy, tangy, and loaded with heat. Perfect for those who dare!</p>
          </div>

          <div className="featured-card">
            <div className="card-icon">🥤</div>
            <h3>Signature Drinks</h3>
            <p>Cool, refreshing beverages to balance the heat. Your perfect companion.</p>
          </div>

          <div className="featured-card">
            <div className="card-icon">🍟</div>
            <h3>Crispy Sides</h3>
            <p>Golden fries, onion rings, and more. The perfect complement.</p>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="about-preview">
        <div className="about-content">
          <h2>Why Choose ChickoFlame?</h2>
          <ul className="features-list">
            <li>✨ Fresh ingredients delivered daily</li>
            <li>🔥 Expert flame-grilling techniques</li>
            <li>⚡ Fast and friendly service</li>
            <li>🎯 Customizable spice levels</li>
          </ul>
          <Link to="/about" className="secondary-button">
            Learn More About Us
          </Link>
        </div>
        <div className="about-image">
          <div className="image-placeholder">🔥🍗🔥</div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready for a Flame-Grilled Experience?</h2>
          <p>Order now or visit us today!</p>
          <div className="cta-buttons">
            <Link to="/contact" className="cta-button-primary">
              Contact Us
            </Link>
            <Link to="/menu" className="cta-button-secondary">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
