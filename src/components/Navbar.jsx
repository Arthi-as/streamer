import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">
          <span className="logo-icon">▶</span>
          <span className="logo-text">MyTube</span>
        </div>
        <input 
          type="text" 
          className="search-bar" 
          placeholder="Search videos..." 
        />
        <div className="nav-links">
          <button className="nav-btn">Sign In</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
