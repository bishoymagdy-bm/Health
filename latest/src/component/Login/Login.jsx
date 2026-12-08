import { useState } from 'react'
import './Login.css'
import logo from '../../assets/image/logo.jpeg'
import watch from '../../assets/image/clock.jpeg'

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="6" width="16" height="12" rx="2" />
      <path d="m5 8 7 5 7-5" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" />
    </svg>
  )
}

function EyeIcon({ visible }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
      {!visible && <path d="m4 20 16-16" />}
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  )
}

export default function Home() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <main className="login-page">
      <div className="login-layout">
        <section className="intro-panel" aria-labelledby="intro-title">
          <a className="brand" href="/" aria-label="HealthSense home">
            <img src={logo} alt="" />
            <span>Health<span className="brand-accent">Sense</span></span>
          </a>

          <div className="intro-copy">
            <h1 id="intro-title">
              Smart Health
              <br />
              Monitoring
              <br />
              for a Healthier
              <br />
              Tomorrow
            </h1>
            <p className="tagline">MONITOR <span>•</span> CARE <span>•</span> ALERT</p>
          </div>

          <img
            className="watch-image"
            src={watch}
            alt="Smartwatch displaying heart rate and health information"
          />
        </section>

        <section className="login-card" aria-labelledby="login-title">
          <header className="login-heading">
            <h2 id="login-title">Welcome Back! <span aria-hidden="true">👋</span></h2>
            <p>Log in to continue your journey</p>
          </header>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="input-wrap">
              <MailIcon />
              <span className="sr-only">Email Address</span>
              <input
                type="email"
                placeholder="Email Address"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>

            <label className="input-wrap password-wrap">
              <LockIcon />
              <span className="sr-only">Password</span>
              <input
                type={passwordVisible ? 'text' : 'password'}
                placeholder="Password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                className="password-toggle"
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
              >
                <EyeIcon visible={passwordVisible} />
              </button>
            </label>

            <div className="form-options">
              <label className="remember-option">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <button className="text-button" type="button">Forgot Password?</button>
            </div>

            <button className="login-button" type="submit">
              Log In <ArrowIcon />
            </button>
          </form>

          <div className="divider"><span>or</span></div>
          <p className="signup-prompt">
            Don’t have an account?
            <button className="text-button" type="button">Create Account</button>
          </p>

          <div className="social-options">
            <button className="social-button" type="button">
              <span className="google-mark" aria-hidden="true">G</span>
              Continue with Google
            </button>
            <button className="social-button" type="button">
              <svg className="apple-mark" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16.4 12.8c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.3.7-2.9.7-.6 0-1.5-.7-2.5-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 .9 7.9.6.9 1.3 1.9 2.2 1.9.9 0 1.2-.6 2.4-.6s1.5.6 2.5.6 1.6-.9 2.2-1.8c.7-1 .9-1.9.9-2-.1 0-1.2-.5-1.2-2.3ZM14.5 6.8a3.5 3.5 0 0 0 .8-2.5 3.6 3.6 0 0 0-2.3 1.2 3.2 3.2 0 0 0-.8 2.4 3 3 0 0 0 2.3-1.1Z" />
              </svg>
              Continue with Apple
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}
