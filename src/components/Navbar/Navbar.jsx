import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'

const Navbar = () => {

    const [menuOpen, setMenuOpen] = React.useState("home");   

  return (
    <div className='navbar'>
        <img src={assets.logo} alt="" className="logo"/>
        <ul className="navbar-menu">
            <li className={menuOpen=== "home" ? "active" : ""} onClick={() => setMenuOpen("home")}>home</li>
            <li className={menuOpen=== "menu" ? "active" : ""} onClick={() => setMenuOpen("menu")}>menu</li>
            <li className={menuOpen=== "mobile-app" ? "active" : ""} onClick={() => setMenuOpen("mobile-app")}>mobile-app</li>
            <li className={menuOpen=== "contact us" ? "active" : ""} onClick={() => setMenuOpen("contact us")}>contact us</li>
        </ul>
        <div className="navbar-right">
            <img src={assets.search_icon} alt="" />
            <div className='navbar-search-icon'>
                <img src={assets.basket_icon} alt="" />
                <div className="dot"></div>
            </div>
            <button>sign in</button>
        </div>
    </div>
  )
}

export default Navbar
