import React from 'react'
import './loginPopup.css'
import { assets } from '../../assets/assets'

const loginPopup = ({ setShowLoginPopup }) => {

    const [currState, setCurrState] = React.useState("Sign Up");

    const handleSubmit = (event) => {
        event.preventDefault();
    };

  return (
    <div className='login-popup'>
        <form className="login-popup-container" onSubmit={handleSubmit}>
            <div className="login-popup-title">
                <h2>{currState}</h2>
                <img src={assets.cross_icon} alt="Close" onClick={() => setShowLoginPopup(false)} />
            </div>
            <div className="login-popup-inputs">
                {currState === "Sign Up" && <input type="text" placeholder="Your name" required />}
                <input type="email" placeholder="Your email" required />
                <input type="password" placeholder="Password" required />
            </div>
            <button type="submit">{currState === "Sign Up" ? "Create Account" : "Login"}</button>
            <div className="login-popup-condition">
                <input type="checkbox" required />
                <p>By continuing, I agree to the terms of use & privacy policy.</p>
            </div>
            {currState === "Login"
                ? <p>Don't have an account? <span onClick={() => setCurrState("Sign Up")}>Sign Up here</span></p>
                : <p>Already have an account? <span onClick={() => setCurrState("Login")}>Login here</span></p>
            }
        </form>
    </div>
  )
}

export default loginPopup