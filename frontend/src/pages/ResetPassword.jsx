import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { resetPassword } from '../api.js';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const token = params.get('token');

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
      await resetPassword(token, password);
      alert('Password updated. Sign in with your new password.');
      navigate('/loginin.html', { replace: true });
    } catch (error) {
      alert('Error: ' + error.message);
      setBusy(false);
    }
  }

  return (
    <div className="main-content">
      <Link to="/loginin.html" className="back-link">← Back to Sign In</Link>
      <div className="form-container">
        <h1 className="form-title">Reset Password</h1>
        {token ? (
          <form onSubmit={submit}>
            <FormField id="password" label="Password" type="password" placeholder="Create a password" autoComplete="new-password" required />
            <FormField id="confirm-password" label="Confirm Password" type="password" placeholder="Confirm your password" autoComplete="new-password" required />
            <button type="submit" className="submit-btn" disabled={busy}>Reset Password</button>
          </form>
        ) : <p>This password reset link is invalid.</p>}
      </div>
    </div>
  );
}
