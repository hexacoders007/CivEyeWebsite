// LogIn.js (Modified - without React Router)
import React, { useState } from "react";
import "./LogIn.css";
import logo from "../assets/CivEye_Logo.png";

export default function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert('Please fill in both email and password fields.');
      return;
    }
    // Here you can add actual login logic (e.g., API call)
    // For now, just set logged in state on successful validation
    setIsLoggedIn(true);
  };

  return (
    <div className="lo-bg">
      <div className="lo-card">
        {/* Brand (centered) */}
        <div className="lo-brand-center">
          <img className="lo-logo" src={logo} alt="CivEye logo" />
          <div className="lo-title-wrap">
            <h1 className="lo-title">CivEye</h1>
            <p className="lo-tag">Spot. Report. Resolve.</p>
          </div>
        </div>

        {/* Form (narrower, centered) */}
        <form className="lo-form" onSubmit={handleSubmit}>
          {/* Email */}
          <label className="lo-label" htmlFor="email">Email</label>
          <input
            id="email"
            className="lo-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password */}
          <label className="lo-label" htmlFor="password">Password</label>
          <input
            id="password"
            className="lo-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Remember + Forgot */}
          <div className="lo-row between">
            <label className="lo-remember">
              <input type="checkbox" /> <span>Remember me</span>
            </label>
            <a className="lo-link" href="#forgot">Forgot password?</a>
          </div>

          {/* Buttons (same width as inputs) */}
          <button type="submit" className="lo-primary">Log In</button>

          <button type="button" className="lo-google">
            <span className="lo-gicon" aria-hidden>
              <svg viewBox="0 0 48 48" width="20" height="20">
                <path fill="#EA4335" d="M24 9.5c3.15 0 5.98 1.09 8.21 2.87l6.16-6.16C34.9 3.27 29.77 1.5 24 1.5 14.8 1.5 6.87 6.74 3.18 14.23l7.86 6.1C13.04 14.5 18.02 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.5 24.5c0-1.61-.16-3.16-.46-4.66H24v9.1h12.7c-.55 2.97-2.22 5.49-4.72 7.18l7.23 5.61c4.22-3.9 7.29-9.67 7.29-17.23z"/>
                <path fill="#FBBC05" d="M11.04 20.33l-7.86-6.1C1.48 16.8.5 20.27.5 24c0 3.66.95 7.1 2.63 10.12l8.31-6.47A14.43 14.43 0 0 1 10.9 24c0-1.27.05-2.19.14-3.67z"/>
                <path fill="#34A853" d="M24 47c6.49 0 11.95-2.15 15.93-5.77l-7.23-5.61c-2 1.35-4.57 2.16-8.7 2.16-6 0-10.96-4.02-12.63-9.62l-8.31 6.47C6.66 42.98 14.63 47 24 47z"/>
              </svg>
            </span>
            <span>Sign in with Google</span>
          </button>

          {/* <div className="lo-footer">
            Don’t have an account?{" "}
            <a className="lo-link" href="#signup">Sign up for free!</a>
          </div> */}
        </form>
      </div>
    </div>
  );
}