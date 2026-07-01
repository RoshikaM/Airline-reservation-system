import React, { useState } from 'react';

export default function RegisterView({ onRegister, onNavigate }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passport, setPassport] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('Male');
  const [age, setAge] = useState(30);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    const newUser = {
      name,
      email,
      password,
      passport,
      phone,
      gender,
      age: parseInt(age),
      role: 'customer',
      frequentFlyerNo: `FF-${Math.floor(10000 + Math.random() * 90000)}-${name.charAt(0).toUpperCase()}`
    };

    const success = onRegister(newUser);
    if (!success) {
      setError("An account with this email address already exists.");
    }
  };

  return (
    <div className="container page-container d-flex align-items-center justify-content-center animate-fade-in">
      <div className="card shadow-lg border-0 p-4 rounded-4" style={{ maxWidth: '600px', width: '100%', backgroundColor: 'var(--white)' }}>
        <div className="text-center mb-4">
          <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
            <i className="fa-solid fa-user-plus fa-xl"></i>
          </div>
          <h3 className="fw-bold">Create Account</h3>
          <p className="text-muted small">Register today to start earning miles and track your flight bookings</p>
        </div>

        {error && (
          <div className="alert alert-danger d-flex align-items-center small py-2 px-3 mb-3 border-0 rounded-3">
            <i className="fa-solid fa-circle-exclamation me-2"></i>
            <div>{error}</div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3 text-start">
              <label className="form-label small fw-semibold text-muted">Full Name <span className="text-danger">*</span></label>
              <input 
                type="text" 
                className="form-control bg-light" 
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="col-md-6 mb-3 text-start">
              <label className="form-label small fw-semibold text-muted">Email Address <span className="text-danger">*</span></label>
              <input 
                type="email" 
                className="form-control bg-light" 
                placeholder="johndoe@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3 text-start">
              <label className="form-label small fw-semibold text-muted">Password <span className="text-danger">*</span></label>
              <input 
                type="password" 
                className="form-control bg-light" 
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="col-md-6 mb-3 text-start">
              <label className="form-label small fw-semibold text-muted">Confirm Password <span className="text-danger">*</span></label>
              <input 
                type="password" 
                className="form-control bg-light" 
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3 text-start">
              <label className="form-label small fw-semibold text-muted">Passport Number <span className="text-danger">*</span></label>
              <input 
                type="text" 
                className="form-control bg-light" 
                placeholder="A12345678"
                value={passport}
                onChange={(e) => setPassport(e.target.value)}
                required
              />
            </div>
            <div className="col-md-6 mb-3 text-start">
              <label className="form-label small fw-semibold text-muted">Contact Number <span className="text-danger">*</span></label>
              <input 
                type="tel" 
                className="form-control bg-light" 
                placeholder="+1 (555) 019-2834"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-md-6 mb-3 mb-md-0 text-start">
              <label className="form-label small fw-semibold text-muted">Gender</label>
              <select 
                className="form-select bg-light"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="col-md-6 text-start">
              <label className="form-label small fw-semibold text-muted">Age <span className="text-danger">*</span></label>
              <input 
                type="number" 
                className="form-control bg-light" 
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2.5 fw-bold rounded-3 mb-3 text-uppercase">
            Register Account <i className="fa-solid fa-user-plus ms-2"></i>
          </button>
        </form>

        <p className="text-center text-muted small mb-0">
          Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('login'); }} className="text-primary fw-semibold">Sign In</a>
        </p>
      </div>
    </div>
  );
}
