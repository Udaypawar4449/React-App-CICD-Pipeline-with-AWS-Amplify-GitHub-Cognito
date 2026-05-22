import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function RegisterPage() {
  const [step, setStep] = useState('register'); // 'register' | 'confirm'
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '', code: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register, confirmRegistration } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      await register(form.username, form.password, form.email);
      setStep('confirm');
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await confirmRegistration(form.username, form.code);
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Confirmation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">{step === 'register' ? 'Create account' : 'Verify email'}</h1>
        <p className="auth-subtitle">
          {step === 'register'
            ? 'Join thousands of users today'
            : `We sent a verification code to ${form.email}`}
        </p>

        {error && <div className="error-banner" role="alert">{error}</div>}

        {step === 'register' ? (
          <form onSubmit={handleRegister} noValidate>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input id="username" name="username" type="text" value={form.username} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" value={form.password} onChange={handleChange} required minLength={8} />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input id="confirmPassword" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleConfirm} noValidate>
            <div className="form-group">
              <label htmlFor="code">Verification Code</label>
              <input id="code" name="code" type="text" value={form.code} onChange={handleChange} required placeholder="Enter 6-digit code" />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify Account'}
            </button>
          </form>
        )}

        <div className="auth-links">
          <Link to="/login">Already have an account? Sign in</Link>
        </div>
      </div>
    </div>
  );
}
