import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="soccer-nav" aria-label="Main navigation">
      <div className="container nav-inner">
        <NavLink to="/" className="nav-brand" aria-label="Soccer Dream home">
          <span className="brand-ball">⚽</span> SOCCER<span className="brand-accent">DREAM</span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/players">Players</NavLink>
          <NavLink to="/news">News</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
