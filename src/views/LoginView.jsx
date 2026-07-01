import React, { useState } from 'react';

export default function LoginView({ onLogin, onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = onLogin(email, password);
    if (!success) {
      setError('Invalid email or password. Please try again.');
    }
  };

  const selectPreset = (presetEmail, presetPassword) => {
    setEmail(presetEmail);
    setPassword(presetPassword);
    setError('');
  };

  return (
    <div className="container page-container d-flex align-items-center justify-content-center animate-fade-in">
      <div className="card shadow-lg border-0 p-4 rounded-4" style={{ maxWidth: '450px', width: '100%', backgroundColor: 'var(--white)' }}>
        <div className="text-center mb-4">
          <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
            <i className="fa-solid fa-lock fa-xl"></i>
          </div>
          <h3 className="fw-bold">Sign In</h3>
          <p className="text-muted small">Access your SkyFly account, book flights, and manage details</p>
        </div>

        {error && (
          <div className="alert alert-danger d-flex align-items-center small py-2 px-3 mb-3 border-0 rounded-3">
            <i className="fa-solid fa-circle-exclamation me-2"></i>
            <div>{error}</div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3 text-start">
            <label className="form-label small fw-semibold text-muted">Email Address</label>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0"><i className="fa-solid fa-envelope text-muted"></i></span>
              <input 
                type="email" 
                className="form-control border-start-0 bg-light" 
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group mb-4 text-start">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <label className="form-label small fw-semibold text-muted mb-0">Password</label>
              <a href="#" className="small text-primary fw-semibold" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
            </div>
            <div className="input-group">
              <span className="input-group-text bg-light border-end-0"><i className="fa-solid fa-key text-muted"></i></span>
              <input 
                type="password" 
                className="form-control border-start-0 bg-light" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2.5 fw-bold rounded-3 mb-3 text-uppercase">
            Login <i className="fa-solid fa-arrow-right-to-bracket ms-2"></i>
          </button>
        </form>

        <p className="text-center text-muted small mb-4">
          Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('register'); }} className="text-primary fw-semibold">Register Now</a>
        </p>

        <div className="bg-light p-3 rounded-3 text-start">
          <p className="fw-bold small text-navy mb-2"><i className="fa-solid fa-circle-info text-primary me-1"></i> Quick Login Presets:</p>
          <div className="d-grid gap-2">
            <button 
              onClick={() => selectPreset('customer@skyfly.com', 'customer123')} 
              className="btn btn-outline-secondary btn-sm text-start py-2 d-flex justify-content-between align-items-center"
            >
              <span><i className="fa-solid fa-user me-2 text-primary"></i> Customer Account</span>
              <span className="badge bg-secondary-subtle text-secondary small">Select</span>
            </button>
            <button 
              onClick={() => selectPreset('admin@skyfly.com', 'admin123')} 
              className="btn btn-outline-secondary btn-sm text-start py-2 d-flex justify-content-between align-items-center"
            >
              <span><i className="fa-solid fa-user-shield me-2 text-danger"></i> Administrator Account</span>
              <span className="badge bg-secondary-subtle text-secondary small">Select</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
