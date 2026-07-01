import React, { useState } from 'react';

export default function ProfileView({ user, onUpdateProfile }) {
  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [passport, setPassport] = useState(user.passport || '');
  const [age, setAge] = useState(user.age || 30);
  const [gender, setGender] = useState(user.gender || 'Male');
  
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile({
      ...user,
      name,
      email,
      phone,
      passport,
      age: parseInt(age),
      gender
    });
    setSuccessMsg('Your profile has been updated successfully.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="container page-container animate-fade-in">
      <div className="row justify-content-center">
        <div className="col-lg-8 text-start">
          <h2 className="fw-bold text-center mb-2">My Profile</h2>
          <p className="text-muted text-center mb-5">Manage your personal settings, traveler records, and profile details.</p>

          {successMsg && (
            <div className="alert alert-success d-flex align-items-center mb-4 py-2 px-3 border-0 rounded-3 small">
              <i className="fa-solid fa-circle-check me-2"></i>
              <div>{successMsg}</div>
            </div>
          )}

          <div className="row g-4">
            {/* Left Column: Stats & Tier info */}
            <div className="col-md-4">
              <div className="card border-0 rounded-4 shadow-sm p-4 bg-white text-center h-100">
                <div className="bg-primary-subtle text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3 mx-auto" style={{ width: '80px', height: '80px' }}>
                  <i className="fa-solid fa-user-astronaut fa-3x"></i>
                </div>
                <h5 className="fw-bold mb-1">{name}</h5>
                <span className="badge bg-secondary-subtle text-secondary small mb-4">{user.role.toUpperCase()}</span>

                <hr />

                <div className="text-start mt-3 small">
                  <div className="mb-3">
                    <span className="text-muted d-block small">Membership Status</span>
                    <strong className="text-primary d-flex align-items-center mt-1"><i className="fa-solid fa-gem text-primary me-1"></i> SkyFly Silver Tier</strong>
                  </div>
                  <div className="mb-3">
                    <span className="text-muted d-block small">Frequent Flyer Number</span>
                    <code className="text-navy font-monospace fw-bold">{user.frequentFlyerNo}</code>
                  </div>
                  <div className="mb-0">
                    <span className="text-muted d-block small">Miles Accumulated</span>
                    <strong className="text-navy">12,450 Miles</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Editable details */}
            <div className="col-md-8">
              <div className="card border-0 rounded-4 shadow-sm p-4 bg-white">
                <h5 className="fw-bold text-navy mb-4"><i className="fa-solid fa-user-pen text-primary me-2"></i> Traveler Profile Details</h5>
                
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted">Full Name <span className="text-danger">*</span></label>
                      <input 
                        type="text" 
                        className="form-control bg-light" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted">Email Address <span className="text-danger">*</span></label>
                      <input 
                        type="email" 
                        className="form-control bg-light" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted">Passport Number <span className="text-danger">*</span></label>
                      <input 
                        type="text" 
                        className="form-control bg-light" 
                        value={passport}
                        onChange={(e) => setPassport(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted">Contact Number <span className="text-danger">*</span></label>
                      <input 
                        type="tel" 
                        className="form-control bg-light" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-md-6">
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
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-muted">Age <span className="text-danger">*</span></label>
                      <input 
                        type="number" 
                        className="form-control bg-light" 
                        min="1"
                        max="120"
                        value={age}
                        onChange={(e) => setAge(parseInt(e.target.value) || 30)}
                        required
                      />
                    </div>
                  </div>

                  <hr className="my-4" />

                  <div className="text-end">
                    <button type="submit" className="btn btn-primary px-5 py-2.5 fw-bold text-uppercase rounded-3">
                      Save Changes <i className="fa-solid fa-floppy-disk ms-2"></i>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
