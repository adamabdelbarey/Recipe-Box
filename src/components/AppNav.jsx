// src/components/AppNav.jsx
import { NavLink, Link } from 'react-router-dom'
import { useTheme } from '../utils/ThemeContext'
import './AppNav.css'

const NAV_ITEMS = [
  { to: '/', icon: 'bi-house-door', label: 'Home' },
  { to: '/favorites', icon: 'bi-heart', label: 'Favorites' },
  { to: '/info', icon: 'bi-info-circle', label: 'Info' },
]

function AppNav() {
  const { theme, toggleTheme } = useTheme()

  const ThemeToggle = (
    <button
      className="theme-toggle-btn"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-fill'}`}></i>
    </button>
  )

  return (
    <>
      {/* ===== Mobile top navbar (< lg) ===== */}
      <header className="app-topbar d-lg-none sticky-top">
        <nav className="navbar">
          <div className="container-fluid px-3">
            <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
              <span className="brand-icon">
                <i className="bi bi-egg-fried text-white"></i>
              </span>
              <span className="brand-text">Recipe Box</span>
            </Link>

            <div className="d-flex align-items-center gap-2">
              {ThemeToggle}
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#mobileNav"
                aria-controls="mobileNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
            </div>
          </div>

          <div className="collapse navbar-collapse" id="mobileNav">
            <ul className="navbar-nav px-3 pb-3">
              {NAV_ITEMS.map(item => (
                <li className="nav-item" key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    data-bs-toggle="collapse"
                    data-bs-target="#mobileNav"
                  >
                    <i className={`bi ${item.icon}`}></i>
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* ===== Desktop sidebar (>= lg) ===== */}
      <aside className="app-sidebar d-none d-lg-flex">
        <div className="sidebar-brand">
          <span className="brand-icon">
            <i className="bi bi-egg-fried text-white"></i>
          </span>
          <div className="brand-text-group">
            <span className="brand-text">Recipe Box</span>
            <span className="brand-subtext">Always Taste Good</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-toggle-row">
            <span>Dark Mode</span>
            <button
              className={`toggle-switch ${theme === 'dark' ? 'on' : ''}`}
              onClick={toggleTheme}
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label="Toggle dark mode"
            >
              <span className="toggle-knob"></span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default AppNav