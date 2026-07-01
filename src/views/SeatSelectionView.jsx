import React, { useState } from 'react';

export default function SeatSelectionView({ flight, passengersCount, onProceedToPayment, onNavigate }) {
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  const rows = 12; // 12 rows of seats
  const seatLettersLeft = ['A', 'B', 'C'];
  const seatLettersRight = ['D', 'E', 'F'];

  const toggleSeat = (seatCode) => {
    if (flight.bookedSeats.includes(seatCode)) return; // Already booked

    if (selectedSeats.includes(seatCode)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatCode));
    } else {
      if (selectedSeats.length >= passengersCount) {
        // Remove the first selected seat to replace it, or alert the user
        setSelectedSeats([...selectedSeats.slice(1), seatCode]);
      } else {
        setSelectedSeats([...selectedSeats, seatCode]);
      }
    }
  };

  const handleProceed = () => {
    if (selectedSeats.length !== passengersCount) {
      alert(`Please select exactly ${passengersCount} seat(s) for your travel.`);
      return;
    }
    onProceedToPayment(selectedSeats);
  };

  const renderSeat = (rowNum, letter) => {
    const seatCode = `${rowNum}${letter}`;
    const isBooked = flight.bookedSeats.includes(seatCode);
    const isSelected = selectedSeats.includes(seatCode);

    return (
      <div 
        key={seatCode}
        className={`seat-item ${isBooked ? 'booked' : ''} ${isSelected ? 'selected' : ''}`}
        onClick={() => toggleSeat(seatCode)}
        title={isBooked ? `Seat ${seatCode} (Booked)` : isSelected ? `Seat ${seatCode} (Selected)` : `Seat ${seatCode} (Available)`}
      >
        {seatCode}
      </div>
    );
  };

  return (
    <div className="container page-container animate-fade-in">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card border-0 rounded-4 shadow-sm p-4 bg-white mb-4">
            <h3 className="fw-bold text-center text-navy mb-2">Select Seats</h3>
            <p className="text-muted text-center small mb-4">
              Select {passengersCount} seat(s) for your flight to {flight.destination.split(' ')[0]}.
            </p>

            {/* Seat Map Legend */}
            <div className="seat-legend border-bottom pb-3 mb-4">
              <div className="legend-item">
                <span className="legend-box" style={{ backgroundColor: 'var(--accent-blue)', borderColor: 'var(--primary-blue)' }}></span>
                <span className="small text-muted">Available</span>
              </div>
              <div className="legend-item">
                <span className="legend-box bg-secondary" style={{ borderColor: '#94a3b8' }}></span>
                <span className="small text-muted">Booked</span>
              </div>
              <div className="legend-item">
                <span className="legend-box" style={{ backgroundColor: 'var(--success)', borderColor: '#059669' }}></span>
                <span className="small text-muted">Selected</span>
              </div>
            </div>

            {/* Airplane Nose Mockup */}
            <div className="text-center mb-4">
              <div className="d-inline-block border border-bottom-0 border-primary rounded-top-pill bg-light" style={{ width: '180px', height: '40px', borderTopWidth: '4px !important' }}>
                <span className="small text-muted fw-bold" style={{ lineHeight: '40px', fontSize: '0.8rem' }}>FRONT OF AIRCRAFT</span>
              </div>
            </div>

            {/* Seat Rows Grid */}
            <div className="d-flex flex-column align-items-center">
              {Array.from({ length: rows }, (_, idx) => {
                const rowNum = idx + 1;
                return (
                  <div className="seat-row" key={rowNum}>
                    {/* Left seats */}
                    {seatLettersLeft.map(letter => renderSeat(rowNum, letter))}
                    
                    {/* Row Number Aisle */}
                    <div className="seat-number-col">{rowNum}</div>
                    
                    {/* Right seats */}
                    {seatLettersRight.map(letter => renderSeat(rowNum, letter))}
                  </div>
                );
              })}
            </div>

            {/* Airplane Tail Mockup */}
            <div className="text-center mt-4 border-top pt-3">
              <div className="d-inline-block border border-top-0 border-primary rounded-bottom bg-light py-1 px-4" style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>
                REAR / GALLEY
              </div>
            </div>
          </div>
        </div>

        {/* Floating Sidebar info */}
        <div className="col-lg-4 text-start">
          <div className="card border-0 rounded-4 shadow-sm p-4 bg-white mb-4">
            <h5 className="fw-bold text-navy mb-3"><i className="fa-solid fa-list-check text-primary me-2"></i> Selection Summary</h5>
            
            <div className="mb-3 small">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Flight:</span>
                <span className="fw-bold text-navy">{flight.flightNo} ({flight.airline})</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Route:</span>
                <span className="fw-semibold text-navy">{flight.source.split(' ')[0]} → {flight.destination.split(' ')[0]}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Passengers:</span>
                <span className="fw-semibold text-navy">{passengersCount} Passenger(s)</span>
              </div>
            </div>

            <hr />

            <div className="p-3 bg-light rounded-3 mb-4">
              <div className="fw-bold text-navy small mb-2"><i className="fa-solid fa-chair text-primary me-1"></i> Selected Seat Numbers:</div>
              {selectedSeats.length === 0 ? (
                <span className="text-danger small fw-semibold">No seats selected yet.</span>
              ) : (
                <div className="d-flex flex-wrap gap-2">
                  {selectedSeats.map(s => (
                    <span key={s} className="badge bg-success py-2 px-3 fw-bold font-monospace" style={{ fontSize: '0.9rem' }}>
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button 
              onClick={handleProceed} 
              disabled={selectedSeats.length !== passengersCount}
              className="btn btn-primary w-100 py-3 fw-bold text-uppercase rounded-3"
            >
              Confirm Seats & Pay <i className="fa-solid fa-credit-card ms-2"></i>
            </button>
          </div>

          <button 
            onClick={() => onNavigate('passenger-details')} 
            className="btn btn-outline-secondary w-100 fw-bold py-2 rounded-3"
          >
            <i className="fa-solid fa-arrow-left me-1"></i> Back to Passenger Details
          </button>
        </div>
      </div>
    </div>
  );
}
