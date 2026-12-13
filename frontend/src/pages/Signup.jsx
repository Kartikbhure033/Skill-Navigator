import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { register } from '../api.js';

export default function Signup() {
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const password = fields.get('password');

    if (password !== fields.get('confirm-password')) {
      alert('Passwords do not match!');
      return;
    }
    setBusy(true);

    try {
      await register(fields.get('email').trim(), password, fields.get('fullname').trim());
      alert('Account created successfully!');
      navigate('/loginin.html');
    } catch (error) {
      alert('Error: ' + error.message);
      setBusy(false);
    }
  }

  return (
    <div className="form-container">
      <div className="back-link">
        <button type="button" onClick={() => navigate('/index.html')}>← Back to Home</button>
      </div>
      <h1 className="form-title">Join Skill Navigator</h1>
      <p className="form-subtitle">Start your learning journey today</p>
      <form onSubmit={submit}>
        <FormField id="fullname" label="Full Name" placeholder="Enter your full name" autoComplete="name" required />
        <FormField id="email" label="Email" type="email" placeholder="your@email.com" autoComplete="email" required />
        <FormField id="password" label="Password" type="password" placeholder="Create a password" autoComplete="new-password" required />
        <FormField id="confirm-password" label="Confirm Password" type="password" placeholder="Confirm your password" autoComplete="new-password" required />
        <div className="checkbox-container flex items-start">
          <input type="checkbox" id="terms" className="checkbox" required />
          <label htmlFor="terms" className="checkbox-label">
            I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
          </label>
        </div>
        <button type="submit" id="Creat-account" className="submit-btn" disabled={busy}>Create Account</button>
      </form>
      <p className="signin-link">Already have an account? <Link to="/loginin.html">Sign in</Link></p>
    </div>
  );
}
