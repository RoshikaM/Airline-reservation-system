import React from 'react';

export default function FlightDetailsView({ flight, passengersCount, onProceedToPassengers, onNavigate }) {
  if (!flight) return null;

  const seatsLeft = 80 - flight.bookedSeats.length;
  const totalPrice = flight.price * passengersCount;

  return (
    <div className="container page-container animate-fade-in">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 rounded-4 shadow-lg overflow-hidden bg-white mb-4">
            {/* Banner */}
            <div className="p-4 text-white" style={{ background: 'linear-gradient(135deg, var(--primary-navy) 0%, var(--primary-blue) 100%)' }}>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <span className="badge bg-warning text-dark fw-bold text-uppercase mb-2">Flight Review</span>
                  <h3 className="text-white fw-bold mb-0">{flight.airline}</h3>
                  <code className="text-white-50">{flight.flightNo}</code>
                </div>
                <div className="text-end">
                  <span className="small text-white-50">Total Fare</span>
                  <h2 className="text-warning fw-bold mb-0">${totalPrice}</h2>
                  <span className="small text-white-50">for {passengersCount} {passengersCount === 1 ? 'passenger' : 'passengers'}</span>
                </div>
              </div>
            </div>

            {/* Flight Route Details */}
            <div className="p-4 border-bottom">
              <h5 className="fw-bold mb-4 text-navy"><i className="fa-solid fa-circle-info text-primary me-2"></i> Itinerary Details</h5>
              <div className="row text-center text-md-start">
                <div className="col-md-5">
                  <div className="p-3 bg-light rounded-3">
                    <span className="text-uppercase fw-bold text-primary small">Departure</span>
                    <h3 className="fw-bold text-navy mt-1 mb-0">{flight.source.split(' ')[0]}</h3>
                    <p className="text-muted small mb-2">{flight.source}</p>
                    <div className="fw-bold text-navy">{flight.departureTime}</div>
                    <span className="small text-muted">{flight.date}</span>
                  </div>
                </div>

                <div className="col-md-2 d-flex flex-column align-items-center justify-content-center my-3 my-md-0">
                  <span className="small text-muted mb-1">Non-stop</span>
                  <div className="d-flex align-items-center w-100 justify-content-center">
                    <div style={{ height: '2px', backgroundColor: 'var(--primary-blue)', width: '30px' }}></div>
                    <i className="fa-solid fa-plane text-primary mx-2"></i>
                    <div style={{ height: '2px', backgroundColor: 'var(--primary-blue)', width: '30px' }}></div>
                  </div>
                  <span className="small text-muted mt-1">12h 15m</span>
                </div>

                <div className="col-md-5">
                  <div className="p-3 bg-light rounded-3">
                    <span className="text-uppercase fw-bold text-primary small">Arrival</span>
                    <h3 className="fw-bold text-navy mt-1 mb-0">{flight.destination.split(' ')[0]}</h3>
                    <p className="text-muted small mb-2">{flight.destination}</p>
                    <div className="fw-bold text-navy">{flight.arrivalTime}</div>
                    <span className="small text-muted">{flight.date}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Inclusions / Policies */}
            <div className="p-4 border-bottom">
              <h5 className="fw-bold mb-3 text-navy"><i className="fa-solid fa-suitcase-rolling text-primary me-2"></i> Baggage & Flight Policies</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="p-3 border rounded-3 h-100 text-start">
                    <div className="fw-bold text-navy mb-1"><i className="fa-solid fa-suitcase text-primary me-2"></i> Baggage Allowance</div>
                    <p className="text-muted small mb-0">{flight.baggage}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-3 border rounded-3 h-100 text-start">
                    <div className="fw-bold text-navy mb-1"><i className="fa-solid fa-rectangle-xmark text-primary me-2"></i> Cancellation & Refund</div>
                    <p className="text-muted small mb-0">{flight.cancellationPolicy}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Fare Summary Breakdown */}
            <div className="p-4 bg-light">
              <h5 className="fw-bold mb-3 text-navy"><i className="fa-solid fa-receipt text-primary me-2"></i> Fare Breakdown</h5>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Base Fare (${flight.price} × {passengersCount} Pax)</span>
                <span className="fw-bold text-navy">${flight.price * passengersCount}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Taxes & Air Carrier Fees</span>
                <span className="fw-semibold text-success">Included</span>
              </div>
              <div className="d-flex justify-content-between mb-0 pt-2 border-top border-secondary-subtle">
                <span className="fw-bold text-navy">Total Amount</span>
                <span className="fw-bold text-primary h4 mb-0">${totalPrice}</span>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="p-4 d-flex justify-content-between align-items-center">
              <button onClick={() => onNavigate('search')} className="btn btn-outline-secondary px-4 fw-bold">
                <i className="fa-solid fa-arrow-left me-1"></i> Back to Search
              </button>
              <button onClick={onProceedToPassengers} className="btn btn-primary btn-lg px-5 fw-bold text-uppercase">
                Proceed to Passenger Details <i className="fa-solid fa-user-pen ms-2"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
