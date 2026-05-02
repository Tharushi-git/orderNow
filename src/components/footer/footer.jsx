import React from 'react'
import './footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <footer className='footer' id='footer'>
        <div className='footer-content'>
            <div className="footer-content-left">
                <img src={assets.logo} alt="logo" />
                <p>Delivery Coverage</p>
                <div className="footer-social-icons">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><img src={assets.facebook_icon} alt="Facebook" /></a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><img src={assets.twitter_icon} alt="Twitter" /></a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><img src={assets.linkedin_icon} alt="LinkedIn" /></a>
                </div>
            </div>
            <div className="footer-content-center">
                <h3>About</h3>
                <ul>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Terms of Service</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-content-center">
                <h3>Contact Us</h3>
                <ul>
                    <li>123 Main Street, City, Country</li>
                    <li>+1 (123) 456-7890</li>
                </ul>
                
            </div>
            <hr />
            <p className="footer-copyright">&copy; 2023 Order Now, All rights reserved.</p>
        </div>
    </footer>
  )
}

export default Footer