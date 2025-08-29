import React from 'react'
import "./Navbar.css"

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">MyWebsite</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" 
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#">About</a></li>
            <li className="nav-item dropdown">
              <a className="nav-link " href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown">
                Contact
              </a>
           
            </li>
            <li className="nav-item"><a className="nav-link" href="#">Email</a></li>
          </ul>
          <form className="d-flex ms-lg-3">
            <input className="form-control me-2 search-input" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn custom-btn" type="submit">Search</button>
          </form>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
