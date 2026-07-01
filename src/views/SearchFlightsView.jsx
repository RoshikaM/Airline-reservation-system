import React, { useState } from 'react';

export default function SearchFlightsView({ initialCriteria, flights, onSelectFlight }) {
  const [source, setSource] = useState(initialCriteria.source || 'New York (JFK)');
  const [destination, setDestination] = useState(initialCriteria.destination || 'London (LHR)');
  const [date, setDate] = useState(initialCriteria.date || '2026-07-10');
  const [passengers, setPassengers] = useState(initialCriteria.passengers || 1);

  // Filter flights by criteria
  const filteredFlights = flights.filter(f => 
    f.source.toLowerCase().includes(source.toLowerCase()) &&
    f.destination.toLowerCase().includes(destination.toLowerCase()) &&
    f.date === date
  );

  const sources = ["New York (JFK)", "London (LHR)", "Tokyo (HND)", "Paris (CDG)", "Singapore (SIN)"];
  const dests = ["London (LHR)", "New York (JFK)", "Paris (CDG)", "Tokyo (HND)", "Singapore (SIN)", "Maldives (MLE)"];

  return (
    <div className="container page-container animate-fade-in">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Search Flight Results</h2>
        <p className="text-muted">Find the best fares, check durations, and reserve seats immediately.</p>
      </div>

      {/* Inline Search Bar */}
      <div className="card border-0 rounded-4 shadow-sm p-4 mb-5 bg-white">
        <h5 className="fw-bold mb-3"><i className="fa-solid fa-sliders text-primary me-2"></i> Refine Search</h5>
        <div className="row g-3">
          <div className="col-md-3 text-start">
            <label className="form-label small fw-semibold text-muted">From</label>
            <select 
              className="form-select bg-light" 
              value={source} 
              onChange={(e) => setSource(e.target.value)}
            >
              {sources.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="col-md-3 text-start">
            <label className="form-label small fw-semibold text-muted">To</label>
            <select 
              className="form-select bg-light" 
              value={destination} 
              onChange={(e) => setDestination(e.target.value)}
            >
              {dests.map(d => (
                <option key={d} value={d} disabled={d === source}>{d}</option>
              ))}
            </select>
          </div>
          <div className="col-md-3 text-start">
            <label className="form-label small fw-semibold text-muted">Departure Date</label>
            <input 
              type="date" 
              className="form-control bg-light" 
              value={date} 
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="col-md-3 text-start">
            <label className="form-label small fw-semibold text-muted">Passengers</label>
            <input 
              type="number" 
              className="form-control bg-light" 
              min="1" 
              max="10" 
              value={passengers} 
              onChange={(e) => setPassengers(parseInt(e.target.value))}
            />
          </div>
        </div>
      </div>

      {/* Flight Search Results */}
      <div className="card border-0 rounded-4 shadow-sm p-4 bg-white">
        <h4 className="fw-bold mb-4 text-navy"><i className="fa-solid fa-list text-primary me-2"></i> Available Flights ({filteredFlights.length})</h4>
        
        {filteredFlights.length === 0 ? (
          <div className="text-center py-5">
            <div className="text-danger mb-3"><i className="fa-solid fa-plane-slash fa-3x"></i></div>
            <h5 className="fw-semibold">No flights found</h5>
            <p className="text-muted small col-md-8 mx-auto mb-4">
              We couldn't find any direct flights from <strong className="text-dark">{source}</strong> to <strong className="text-dark">{destination}</strong> on <strong className="text-dark">{date}</strong>.
            </p>
            <div className="bg-light p-3 rounded-3 text-start col-md-8 mx-auto">
              <span className="fw-bold small text-navy"><i className="fa-solid fa-circle-question text-primary me-1"></i> Try searching for these mock dates in our system:</span>
              <ul className="small text-muted mb-0 mt-1">
                <li>Route: <strong>New York (JFK) → London (LHR)</strong> on <strong>2026-07-10</strong></li>
                <li>Route: <strong>New York (JFK) → Paris (CDG)</strong> on <strong>2026-07-10</strong></li>
                <li>Route: <strong>London (LHR) → Tokyo (HND)</strong> on <strong>2026-07-12</strong></li>
                <li>Route: <strong>Paris (CDG) → Maldives (MLE)</strong> on <strong>2026-07-20</strong></li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr className="table-light">
                  <th>Airline / Flight</th>
                  <th>Route</th>
                  <th>Dep / Arr Time</th>
                  <th>Available Seats</th>
                  <th>Price / Pax</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredFlights.map((flight) => {
                  const seatsLeft = 80 - flight.bookedSeats.length;
                  return (
                    <tr key={flight.id}>
                      <td>
                        <div className="fw-bold text-navy">{flight.airline}</div>
                        <span className="badge bg-secondary-subtle text-secondary font-monospace">{flight.flightNo}</span>
                      </td>
                      <td>
                        <div className="fw-semibold">{flight.source} → {flight.destination}</div>
                        <span className="small text-muted" style={{ fontSize: '0.75rem' }}>Non-stop</span>
                      </td>
                      <td>
                        <div><strong className="text-navy">{flight.departureTime}</strong></div>
                        <span className="small text-muted">Arrival: {flight.arrivalTime}</span>
                      </td>
                      <td>
                        <div className="fw-bold">{seatsLeft} seats left</div>
                        <div className="progress mt-1" style={{ height: '5px', width: '120px' }}>
                          <div 
                            className="progress-bar bg-primary" 
                            role="progressbar" 
                            style={{ width: `${(seatsLeft / 80) * 100}%` }}
                          ></div>
                        </div>
                      </td>
                      <td>
                        <div className="h5 fw-bold text-primary mb-0">${flight.price}</div>
                        <span className="small text-muted" style={{ fontSize: '0.75rem' }}>Incl. taxes</span>
                      </td>
                      <td className="text-center">
                        <button 
                          onClick={() => onSelectFlight(flight, passengers)} 
                          className="btn btn-primary fw-bold text-uppercase px-4 rounded-3"
                        >
                          Book Now <i className="fa-solid fa-chevron-right ms-1"></i>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
