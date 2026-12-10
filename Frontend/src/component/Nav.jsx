// import React from 'react'
import { Link } from 'react-router-dom';
import './Nav.css'
// import SignUp from '../pages/SignUp';
  
const Nav = () => {
  return (
    <nav className="Navbar">
            {/* Website Logo */}
            <div className="logo">
                Foodie<span>Hub✿</span>
            </div>

            {/* Signup and login btn */}
            <div className="NavbarBtn">
                <Link to = '/signup' className="Signup">Signup</Link>

                <Link to="/login" className='Login'>Login</Link>
            </div>
    </nav>
  )
}

export default Nav