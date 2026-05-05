import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/storeContext'

const Navbar = ({ setShowLoginPopup }) => {

    const [menuOpen, setMenuOpen] = React.useState("home");   
    const { cartItems } = React.useContext(StoreContext);
    const cartCount = Object.values(cartItems).reduce((total, count) => total + count, 0);

  return (
    <div className='navbar'>
        <Link to='/'><img src={assets.logo} alt="" className="logo"/></Link>
        <ul className="navbar-menu">
            <Link to='/' className={menuOpen=== "home" ? "active" : ""} onClick={() => setMenuOpen("home")}>home</Link>
            <a href='#explore-menu' className={menuOpen=== "menu" ? "active" : ""} onClick={() => setMenuOpen("menu")}>menu</a>
            <a href='#app-download' className={menuOpen=== "mobile-app" ? "active" : ""} onClick={() => setMenuOpen("mobile-app")}>mobile-app</a>
            <a href='#footer' className={menuOpen=== "contact us" ? "active" : ""} onClick={() => setMenuOpen("contact us")}>contact us</a>
        </ul>
        <div className="navbar-right">
            <img src={assets.search_icon} alt="" />
            <div className='navbar-search-icon'>
                <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                {cartCount > 0 && <div className="dot">{cartCount}</div>}
            </div>
            <button onClick={() => setShowLoginPopup(true)}>sign in</button>
        </div>
    </div>
  )
}

export default Navbar
