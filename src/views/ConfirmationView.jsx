import React from 'react';

export default function ConfirmationView({ booking, flights, onNavigate }) {
  if (!booking) return null;

  const flight = flights.find(f => f.id === booking.flightId) || {};

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container page-container animate-fade-in">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Success Banner */}
          <div className="text-center mb-5">
            <div className="text-success mb-3"><i className="fa-solid fa-circle-check fa-4x"></i></div>
            <h2 className="fw-bold text-navy">Booking Confirmed!</h2>
            <p className="text-muted">Thank you for booking with SkyFly. Your ticket is ready and active.</p>
          </div>

          {/* Boarding Pass Design */}
          <div className="boarding-pass-card mb-4 text-start">
            <div className="boarding-pass-header d-flex justify-content-between align-items-center">
              <div>
                <h4 className="mb-0 text-white fw-bold"><i className="fa-solid fa-plane-up me-2"></i> SkyFly Airlines</h4>
                <span className="small text-white-50">{flight.airline}</span>
              </div>
              <div className="text-end">
                <span className="small text-white-50">BOARDING PASS</span>
                <div className="fw-bold font-monospace mt-1" style={{ fontSize: '1.1rem' }}>{booking.id}</div>
              </div>
            </div>

            <div className="boarding-pass-body">
              {/* Departure -> Destination banner */}
              <div className="row align-items-center mb-4">
                <div className="col-5">
                  <span className="text-muted small">From</span>
                  <h3 className="fw-bold text-navy mb-0">{flight.source?.split(' ')[0]}</h3>
                  <span className="small text-muted">{flight.source}</span>
                </div>
                <div className="col-2 text-center">
                  <i className="fa-solid fa-plane text-primary fa-xl"></i>
                </div>
                <div className="col-5 text-end">
                  <span className="text-muted small">To</span>
                  <h3 className="fw-bold text-navy mb-0">{flight.destination?.split(' ')[0]}</h3>
                  <span className="small text-muted text-end d-block">{flight.destination}</span>
                </div>
              </div>

              {/* Pass details */}
              <div className="row g-3">
                <div className="col-md-6 col-6">
                  <span className="text-muted small d-block">Passenger Name</span>
                  <strong className="text-navy">{booking.passengerName}</strong>
                </div>
                <div className="col-md-6 col-6 text-end">
                  <span className="text-muted small d-block">Seat(s)</span>
                  <strong className="text-success font-monospace" style={{ fontSize: '1.1rem' }}>{booking.seatsSelected?.join(', ')}</strong>
                </div>

                <div className="col-md-3 col-6">
                  <span className="text-muted small d-block">Flight No</span>
                  <strong className="text-navy font-monospace">{flight.flightNo}</strong>
                </div>
                <div className="col-md-3 col-6">
                  <span className="text-muted small d-block">Date</span>
                  <strong className="text-navy">{flight.date}</strong>
                </div>
                <div className="col-md-3 col-6">
                  <span className="text-muted small d-block">Departure</span>
                  <strong className="text-navy">{flight.departureTime}</strong>
                </div>
                <div className="col-md-3 col-6 text-end">
                  <span className="text-muted small d-block">Baggage</span>
                  <strong className="text-navy small">{flight.baggage?.split(' ')[0]}</strong>
                </div>
              </div>

              {/* Divider dotted line */}
              <div className="boarding-pass-divider"></div>

              {/* QR and Barcode Mockup */}
              <div className="row align-items-center">
                <div className="col-md-8 text-center text-md-start">
                  <div className="d-inline-block p-2 bg-light rounded border mb-2 text-center" style={{ letterSpacing: '4px', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                    ||||||| | ||||| || |||||| | |||||| |||||||| ||||
                  </div>
                  <p className="text-muted small mb-0 mt-1">Please arrive at the boarding gate 45 minutes prior to departure. Have your passport handy.</p>
                </div>
                <div className="col-md-4 text-center text-md-end mt-3 mt-md-0">
                  {/* QR Code Placeholder using SVG */}
                  <div className="d-inline-block bg-light p-3 border rounded-3 shadow-sm">
                    <svg width="80" height="80" viewBox="0 0 100 100" fill="var(--primary-navy)">
                      {/* Outer boundaries */}
                      <rect x="0" y="0" width="25" height="25"/>
                      <rect x="2.5" y="2.5" width="20" height="20" fill="white"/>
                      <rect x="7.5" y="7.5" width="10" height="10"/>

                      <rect x="75" y="0" width="25" height="25"/>
                      <rect x="77.5" y="2.5" width="20" height="20" fill="white"/>
                      <rect x="82.5" y="7.5" width="10" height="10"/>

                      <rect x="0" y="75" width="25" height="25"/>
                      <rect x="2.5" y="77.5" width="20" height="20" fill="white"/>
                      <rect x="7.5" y="82.5" width="10" height="10"/>

                      {/* Random pixels to look like QR code */}
                      <rect x="40" y="10" width="10" height="10"/>
                      <rect x="55" y="5" width="10" height="15"/>
                      <rect x="35" y="30" width="15" height="10"/>
                      <rect x="60" y="35" width="10" height="10"/>
                      <rect x="15" y="45" width="20" height="10"/>
                      <rect x="45" y="50" width="10" height="25"/>
                      <rect x="75" y="50" width="15" height="10"/>
                      <rect x="60" y="65" width="10" height="20"/>
                      <rect x="30" y="80" width="20" height="10"/>
                      <rect x="80" y="80" width="15" height="15"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
            <button onClick={handlePrint} className="btn btn-outline-primary px-4 py-2.5 fw-bold rounded-3">
              <i className="fa-solid fa-download me-2"></i> Print / Download Ticket
            </button>
            <button onClick={() => onNavigate('dashboard')} className="btn btn-primary px-5 py-2.5 fw-bold text-uppercase rounded-3">
              Go To Dashboard <i className="fa-solid fa-house ms-2"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
