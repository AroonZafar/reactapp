import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>🔥 ChickoFlame</h3>
          <p>Experience the perfect blend of spicy chicken and flame-grilled perfection.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>📍 123 Flavor Street, Food City</p>
          <p>📞 +1 (555) 123-4567</p>
          <p>✉️ info@chickoflame.com</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="footer-social">
            <a href="#" className="footer-social-icon">f</a>
            <a href="#" className="footer-social-icon">𝕏</a>
            <a href="#" className="footer-social-icon">📷</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} ChickoFlame Restaurant. All rights reserved.</p>
      </div>
    </footer>
  )
}
