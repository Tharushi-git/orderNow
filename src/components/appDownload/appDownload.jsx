import React from 'react'
import './appDownload.css'
import { assets } from '../../assets/assets'

const appDownload = () => {
  return (
    <div className='app-download' id="app-download">
        <p>For Better Experience, Download Our App <br/>Order Now</p>
        <div className="app-download-platforms">
            <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer" aria-label="Download from App Store">
                <img src={assets.app_store} alt="App Store" />
            </a>
            <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" aria-label="Download from Google Play">
                <img src={assets.play_store} alt="Google Play" />
            </a>
        </div>
    </div>
  )
}

export default appDownload