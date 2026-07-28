import React from 'react'
import './loginPopup.css'
import { assets } from '../../assets/assets'

const loginPopup = ({ setShowLoginPopup }) => {

    const [currState, setCurrState] = React.useState("Sign Up");
    const [status, setStatus] = React.useState({ type: "", text: "" });
    
    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus({ type: "", text: "" });

        try {
            const url = currState === "Sign Up" ? "/api/user/register" : "/api/user/login";
            const payload = currState === "Sign Up"
                ? { name: data.name, email: data.email, password: data.password }
                : { email: data.email, password: data.password };

            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const result = await res.json().catch(() => null);

            if (res.ok && result && result.success) {
                if (result.token) {
                    localStorage.setItem("token", result.token);
                    // notify other components (Navbar) that auth state changed
                    window.dispatchEvent(new Event('authChanged'));
                }
                setStatus({
                    type: "success",
                    text: result.message || (currState === "Sign Up" ? "Account created successfully" : "Logged in successfully"),
                });
                setTimeout(() => setShowLoginPopup(false), 700);
                return;
            }

            const message = (result && (result.message || result.error)) || "Authentication failed";
            setStatus({ type: "error", text: message });
        } catch (err) {
            console.error("Auth request failed", err);
            setStatus({ type: "error", text: "Unable to contact server. Check backend is running." });
        }
    };
    const [data, setData] = React.useState({
        name: "",
        email: "",
        password: ""
    });

  return (
    <div className='login-popup'>
        <form className="login-popup-container" onSubmit={handleSubmit}>
            <div className="login-popup-title">
                <h2>{currState}</h2>
                <img src={assets.cross_icon} alt="Close" onClick={() => setShowLoginPopup(false)} />
            </div>
            <div className="login-popup-inputs">
                {currState === "Sign Up" && <input type="text" onChange={(e) => setData({...data, name: e.target.value})} placeholder="Your name" required />}
                <input type="email" onChange={(e) => setData({...data, email: e.target.value})} placeholder="Your email" required />
                <input type="password" onChange={(e) => setData({...data, password: e.target.value})} placeholder="Password" required />
            </div>
            {status.text && (
                <div className={`login-popup-message login-popup-message-${status.type}`} role="status" aria-live="polite">
                    {status.text}
                </div>
            )}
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