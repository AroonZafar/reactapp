import { Link } from 'react-router-dom'
import './About.css'

export default function About() {
  return (
    <div className="about">
      <div className="about-hero">
        <h1>About ChickoFlame</h1>
        <p>Where Spice Meets Perfection</p>
      </div>

      <section className="about-story">
        <div className="story-content">
          <h2>Our Story</h2>
          <p>
            ChickoFlame was born from a passion for perfectly grilled chicken and bold flavors. 
            What started as a food truck dream in 2019 has evolved into a beloved destination 
            for spice lovers and chicken enthusiasts alike.
          </p>
          <p>
            Our founder, a culinary adventurer who traveled across Asia, brought back the secret 
            to amazing flame-grilled chicken. Today, we proudly serve our community with fresh, 
            high-quality ingredients and time-honored grilling techniques.
          </p>
        </div>
      </section>

      <section className="about-values">
        <h2>Why We're Different</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🌱</div>
            <h3>Fresh Ingredients</h3>
            <p>We source the finest ingredients daily from local suppliers. No frozen, no compromise.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">🔥</div>
            <h3>Flame Grilling</h3>
            <p>Our signature flame-grilling technique locks in juices and creates that perfect char.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">👨‍🍳</div>
            <h3>Expert Team</h3>
            <p>Our chefs are trained in traditional and modern cooking techniques for optimal flavor.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">❤️</div>
            <h3>Customer Love</h3>
            <p>We treat every customer like family and customize every order to your preferences.</p>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <h2>By The Numbers</h2>
        <div className="stats-grid">
          <div className="stat">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat">
            <div className="stat-number">5</div>
            <div className="stat-label">Years Strong</div>
          </div>
          <div className="stat">
            <div className="stat-number">50+</div>
            <div className="stat-label">Menu Items</div>
          </div>
          <div className="stat">
            <div className="stat-number">100%</div>
            <div className="stat-label">Satisfaction</div>
          </div>
        </div>
      </section>

      <section className="about-team">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <div className="member-avatar">👨‍🍳</div>
            <h3>Chef Marco</h3>
            <p>Head Chef & Founder</p>
            <small>Master of flame-grilling with 20+ years experience</small>
          </div>

          <div className="team-member">
            <div className="member-avatar">👩‍🍳</div>
            <h3>Chef Sofia</h3>
            <p>Recipe Developer</p>
            <small>Creates our signature spice blends and marinades</small>
          </div>

          <div className="team-member">
            <div className="member-avatar">🧑‍💼</div>
            <h3>Alex</h3>
            <p>Operations Manager</p>
            <small>Ensures every customer experience is perfect</small>
          </div>

          <div className="team-member">
            <div className="member-avatar">👩‍💻</div>
            <h3>Maya</h3>
            <p>Customer Experience Lead</p>
            <small>Making sure you have an amazing visit every time</small>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to Experience ChickoFlame?</h2>
        <div className="cta-links">
          <Link to="/menu" className="cta-link-primary">Explore Menu</Link>
          <Link to="/contact" className="cta-link-secondary">Get In Touch</Link>
        </div>
      </section>
    </div>
  )
}
