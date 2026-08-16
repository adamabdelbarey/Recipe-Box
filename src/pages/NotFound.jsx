// src/pages/NotFound.jsx
import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return (
    <div className="not-found-page">
      <span className="not-found-code">404</span>
      <h1>Page not found</h1>
      <p>The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="not-found-link">
        <i className="bi bi-house-door me-2"></i>
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound