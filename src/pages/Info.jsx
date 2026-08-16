// src/pages/Info.jsx
import './Info.css'

function Info() {
  return (
    <div className="info-page">
      <h1>About Recipe Box</h1>
      <p className="info-subtitle">Your personal recipe collection, all in one place.</p>

      <div className="info-card">
        <h3><i className="bi bi-egg-fried me-2"></i>What this is</h3>
        <p>
          Recipe Box helps you save, organize, and search through your own recipes —
          sorted by difficulty, meal type, or cook time, in whichever view suits you.
        </p>
      </div>

      <div className="info-card">
        <h3><i className="bi bi-heart me-2"></i>Favorites</h3>
        <p>
          Tap the heart on any recipe card to save it to your Favorites page for quick access later.
        </p>
      </div>

      <div className="info-card">
        <h3><i className="bi bi-grid-3x3-gap-fill me-2"></i>Views</h3>
        <p>
          Switch between card view and list view from the Home page, depending on whether you want
          a visual browse or a compact scan.
        </p>
      </div>
    </div>
  )
}

export default Info