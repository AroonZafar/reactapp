import { Link } from 'react-router-dom'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <h3 className="sidebar-title">Quick Links</h3>
        <ul className="sidebar-menu">
          <li><Link to="/" className="sidebar-link">🏠 Home</Link></li>
          <li><Link to="/menu" className="sidebar-link">🍗 Menu</Link></li>
          <li><Link to="/about" className="sidebar-link">ℹ️ About Us</Link></li>
          <li><Link to="/contact" className="sidebar-link">📞 Contact</Link></li>
        </ul>
        
        <div className="sidebar-section">
          <h4>Opening Hours</h4>
          <p>Mon-Thu: 10AM - 10PM</p>
          <p>Fri-Sat: 10AM - 11PM</p>
          <p>Sun: 11AM - 10PM</p>
        </div>

        <div className="sidebar-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#" className="social-icon">📘</a>
            <a href="#" className="social-icon">🐦</a>
            <a href="#" className="social-icon">📷</a>
          </div>
        </div>
      </div>
    </aside>
  )
}
