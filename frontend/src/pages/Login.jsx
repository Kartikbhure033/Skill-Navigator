import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { login, requestPasswordReset } from '../api.js';

export default function Login() {
  const formRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setBusy(true);

    try {
      await login(fields.get('email').trim(), fields.get('password'), fields.has('remember'));
      alert('Logged in successfully!');
      navigate('/index.html');
    } catch (error) {
      alert('Error: ' + error.message);
      setBusy(false);
    }
  }

  async function forgotPassword(event) {
    event.preventDefault();
    const email = formRef.current.elements.namedItem('email');
    if (!email.value.trim()) {
      alert('Enter your email address to reset your password.');
      email.focus();
      return;
    }
    if (!email.reportValidity()) return;

    try {
      await requestPasswordReset(email.value.trim());
      alert('If an account exists for this email, a password reset link will be sent.');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  }

  return (
    <div className="main-content">
      <Link to="/index.html" className="back-link">← Back to Home</Link>
      <div className="form-container">
        <h1 className="form-title">Welcome Back</h1>
        <p className="form-subtitle">Sign in to continue your learning journey</p>
        <form ref={formRef} onSubmit={submit}>
          <FormField id="email" label="Email" type="email" placeholder="your@email.com" autoComplete="email" />
          <FormField id="password" label="Password" type="password" placeholder="Enter your password" autoComplete="current-password" />
          <div className="form-options flex items-center justify-between">
            <div className="flex items-center">
              <input type="checkbox" name="remember" id="remember" className="checkbox" />
              <label htmlFor="remember" className="checkbox-label">Remember me</label>
            </div>
            <a href="#" className="forgot-password" onClick={forgotPassword}>Forgot password?</a>
          </div>
          <button type="submit" className="submit-btn" disabled={busy}>Sign In</button>
        </form>
        <p className="signup-link">Don't have an account? <Link to="/signup.html">Sign up</Link></p>
      </div>
    </div>
  );
}
