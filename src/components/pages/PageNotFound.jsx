import { Link } from 'react-router-dom'
import './PageNotFound.css'

export default function PageNotFound() {
  return (
    <div className="not-found">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1>Oops! Page Not Found</h1>
        <p>It looks like this page doesn't exist. But don't worry, our delicious chicken does!</p>
        
        <div className="error-emoji">
          <span className="emoji-float emoji1">🔥</span>
          <span className="emoji-float emoji2">🍗</span>
          <span className="emoji-float emoji3">❓</span>
        </div>

        <div className="not-found-buttons">
          <Link to="/" className="btn-home">🏠 Back to Home</Link>
          <Link to="/menu" className="btn-menu">🍗 View Menu</Link>
        </div>

        <div className="not-found-message">
          <p>But while you're here, know that we're cooking up something amazing at ChickoFlame!</p>
        </div>
      </div>
    </div>
  )
}
