import React, { useState } from 'react';

export default function PassengerDetailsView({ passengersCount, defaultUser, onProceedToSeats, onNavigate }) {
  // Pre-fill Passenger 1 with current user details if available
  const initialPassengers = Array.from({ length: passengersCount }, (_, idx) => {
    if (idx === 0 && defaultUser) {
      return {
        name: defaultUser.name || '',
        age: defaultUser.age || 30,
        gender: defaultUser.gender || 'Male',
        passportNumber: defaultUser.passport || '',
        contactNumber: defaultUser.phone || ''
      };
    }
    return {
      name: '',
      age: '',
      gender: 'Male',
      passportNumber: '',
      contactNumber: ''
    };
  });

  const [passengersList, setPassengersList] = useState(initialPassengers);

  const handleFieldChange = (index, field, value) => {
    const updated = [...passengersList];
    updated[index] = {
      ...updated[index],
      [field]: value
    };
    setPassengersList(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onProceedToSeats(passengersList);
  };

  return (
    <div className="container page-container animate-fade-in">
      <div className="row justify-content-center">
        <div className="col-lg-8 text-start">
          <h2 className="fw-bold text-center mb-2">Passenger Information</h2>
          <p className="text-muted text-center mb-5">Please fill in details exactly as they appear on the passenger passport.</p>

          <form onSubmit={handleSubmit}>
            {passengersList.map((passenger, index) => (
              <div className="card border-0 rounded-4 shadow-sm p-4 mb-4 bg-white" key={index}>
                <h5 className="fw-bold text-navy mb-4 border-bottom pb-2 d-flex justify-content-between align-items-center">
                  <span><i className="fa-solid fa-user text-primary me-2"></i> Passenger {index + 1} {index === 0 && <span className="small text-muted fw-normal">(Primary Passenger)</span>}</span>
                  <span className="badge bg-secondary-subtle text-secondary small">Pax {index + 1}</span>
                </h5>

                <div className="row g-3">
                  <div className="col-md-8">
                    <label className="form-label small fw-semibold text-muted">Full Name <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      placeholder="Enter full name"
                      value={passenger.name}
                      onChange={(e) => handleFieldChange(index, 'name', e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Age <span className="text-danger">*</span></label>
                    <input 
                      type="number" 
                      className="form-control bg-light" 
                      placeholder="Age"
                      min="1"
                      max="120"
                      value={passenger.age}
                      onChange={(e) => handleFieldChange(index, 'age', parseInt(e.target.value) || '')}
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Gender</label>
                    <select 
                      className="form-select bg-light"
                      value={passenger.gender}
                      onChange={(e) => handleFieldChange(index, 'gender', e.target.value)}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Passport Number <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      placeholder="Passport Number"
                      value={passenger.passportNumber}
                      onChange={(e) => handleFieldChange(index, 'passportNumber', e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Contact Number <span className="text-danger">*</span></label>
                    <input 
                      type="tel" 
                      className="form-control bg-light" 
                      placeholder="Phone number"
                      value={passenger.contactNumber}
                      onChange={(e) => handleFieldChange(index, 'contactNumber', e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            ))}

            <div className="d-flex justify-content-between align-items-center mt-5">
              <button 
                type="button" 
                onClick={() => onNavigate('flight-details')} 
                className="btn btn-outline-secondary px-4 fw-bold"
              >
                <i className="fa-solid fa-arrow-left me-1"></i> Back
              </button>
              <button type="submit" className="btn btn-primary btn-lg px-5 fw-bold text-uppercase">
                Select Seats <i className="fa-solid fa-chair ms-2"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
