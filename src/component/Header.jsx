import React from 'react'

export default function Header() {
  return (
    <div>
        <nav className="navbar navbar-expand-lg ">
  <div className="container">
    <a className="navbar-brand" href="#">
        <img src='https://static.vecteezy.com/system/resources/previews/014/414/661/original/nike-swoosh-logo-on-transparent-background-free-vector.jpg' className='img-fluid logo' alt=''></img>
        </a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">Men</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Women</a>
        </li>
        
        <li className="nav-item">
          <a className="nav-link" href="#">Child</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="#">Customized</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
    </div>
  )
}