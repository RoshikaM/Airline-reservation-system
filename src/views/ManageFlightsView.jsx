import React, { useState } from 'react';

export default function ManageFlightsView({ flights, onAddFlight, onUpdateFlight, onDeleteFlight, onNavigate }) {
  const [editingFlight, setEditingFlight] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);

  // Form states
  const [airline, setAirline] = useState('');
  const [flightNo, setFlightNo] = useState('');
  const [source, setSource] = useState('New York (JFK)');
  const [destination, setDestination] = useState('London (LHR)');
  const [departureTime, setDepartureTime] = useState('08:30 AM');
  const [arrivalTime, setArrivalTime] = useState('08:45 PM');
  const [date, setDate] = useState('2026-07-10');
  const [price, setPrice] = useState(499);
  const [baggage, setBaggage] = useState('7kg Cabin + 23kg Check-in');
  const [cancellationPolicy, setCancellationPolicy] = useState('Free cancellation within 24 hours');

  const sources = ["New York (JFK)", "London (LHR)", "Tokyo (HND)", "Paris (CDG)", "Singapore (SIN)"];
  const dests = ["London (LHR)", "New York (JFK)", "Paris (CDG)", "Tokyo (HND)", "Singapore (SIN)", "Maldives (MLE)"];

  const handleEditClick = (flight) => {
    setEditingFlight(flight);
    setAirline(flight.airline);
    setFlightNo(flight.flightNo);
    setSource(flight.source);
    setDestination(flight.destination);
    setDepartureTime(flight.departureTime);
    setArrivalTime(flight.arrivalTime);
    setDate(flight.date);
    setPrice(flight.price);
    setBaggage(flight.baggage);
    setCancellationPolicy(flight.cancellationPolicy);
    setIsFormVisible(true);
  };

  const handleAddNewClick = () => {
    setEditingFlight(null);
    setAirline('');
    setFlightNo('');
    setSource('New York (JFK)');
    setDestination('London (LHR)');
    setDepartureTime('08:00 AM');
    setArrivalTime('10:00 PM');
    setDate('2026-07-10');
    setPrice(350);
    setBaggage('7kg Cabin + 23kg Check-in');
    setCancellationPolicy('Free cancellation within 24 hours');
    setIsFormVisible(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const flightData = {
      airline,
      flightNo,
      source,
      destination,
      departureTime,
      arrivalTime,
      date,
      price: parseInt(price),
      baggage,
      cancellationPolicy,
      availableSeats: 80,
    };

    if (editingFlight) {
      onUpdateFlight({ ...editingFlight, ...flightData });
    } else {
      onAddFlight({
        id: `FL-${Math.floor(100 + Math.random() * 900)}`,
        bookedSeats: [],
        ...flightData
      });
    }

    setIsFormVisible(false);
    setEditingFlight(null);
  };

  return (
    <div className="container-fluid animate-fade-in">
      <div className="row">
        {/* Admin Left Sidebar */}
        <div className="col-md-3 col-lg-2 px-0">
          <div className="admin-sidebar d-flex flex-column">
            <h5 className="fw-bold px-4 mb-4 text-white-50"><i className="fa-solid fa-toolbox me-2"></i> Admin Panel</h5>
            <nav className="nav flex-column flex-grow-1">
              <button onClick={() => onNavigate('admin-dashboard')} className="btn nav-link text-start border-0 bg-transparent py-2.5">
                <i className="fa-solid fa-chart-line"></i> Dashboard
              </button>
              <button onClick={() => onNavigate('manage-flights')} className="btn nav-link active text-start border-0 bg-transparent py-2.5">
                <i className="fa-solid fa-plane"></i> Manage Flights
              </button>
              <button onClick={() => onNavigate('manage-users')} className="btn nav-link text-start border-0 bg-transparent py-2.5">
                <i className="fa-solid fa-users-gear"></i> Manage Users
              </button>
            </nav>
            <div className="p-3 border-top border-secondary text-center small text-white-50">
              SkyFly Administrator
            </div>
          </div>
        </div>

        {/* Main Admin Area */}
        <div className="col-md-9 col-lg-10 p-4 text-start">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold text-navy mb-1">Manage Flights</h2>
              <p className="text-muted small mb-0">Create new flight routes, edit flight pricing and departure schedules, or suspend services.</p>
            </div>
            {!isFormVisible && (
              <button onClick={handleAddNewClick} className="btn btn-primary fw-bold">
                <i className="fa-solid fa-plus me-1"></i> Add Flight Route
              </button>
            )}
          </div>

          {isFormVisible ? (
            /* Add / Edit Flight Form */
            <div className="card border-0 rounded-4 shadow-sm p-4 bg-white mb-4">
              <h4 className="fw-bold text-navy mb-4">
                <i className="fa-solid fa-plane-circle-exclamation text-primary me-2"></i>
                {editingFlight ? `Modify Route: ${editingFlight.flightNo}` : 'Add New Flight Route'}
              </h4>
              
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Airline Name <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      placeholder="e.g. Skyward Airways"
                      value={airline}
                      onChange={(e) => setAirline(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Flight Number <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      placeholder="e.g. SA-123"
                      value={flightNo}
                      onChange={(e) => setFlightNo(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">From (Origin) <span className="text-danger">*</span></label>
                    <select 
                      className="form-select bg-light" 
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                    >
                      {sources.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">To (Destination) <span className="text-danger">*</span></label>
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

                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Departure Date <span className="text-danger">*</span></label>
                    <input 
                      type="date" 
                      className="form-control bg-light" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Departure Time <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      placeholder="e.g. 08:30 AM"
                      value={departureTime}
                      onChange={(e) => setDepartureTime(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Arrival Time <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      placeholder="e.g. 08:45 PM"
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Base Ticket Price ($) <span className="text-danger">*</span></label>
                    <input 
                      type="number" 
                      className="form-control bg-light" 
                      min="1"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Baggage Allowance Policy</label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      value={baggage}
                      onChange={(e) => setBaggage(e.target.value)}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold text-muted">Cancellation Policy</label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      value={cancellationPolicy}
                      onChange={(e) => setCancellationPolicy(e.target.value)}
                    />
                  </div>
                </div>

                <hr className="my-4" />

                <div className="d-flex justify-content-end gap-2">
                  <button 
                    type="button" 
                    onClick={() => { setIsFormVisible(false); setEditingFlight(null); }} 
                    className="btn btn-outline-secondary px-4 fw-semibold"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary px-5 fw-bold text-uppercase">
                    {editingFlight ? 'Save Updates' : 'Add Route'}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Flights Listing Table */
            <div className="card border-0 rounded-4 shadow-sm p-4 bg-white">
              <h4 className="fw-bold mb-4 text-navy"><i className="fa-solid fa-list-check text-primary me-2"></i> Current Flights Database</h4>
              
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr className="table-light">
                      <th>Flight ID</th>
                      <th>Airline / No</th>
                      <th>Route</th>
                      <th>Departure Schedule</th>
                      <th>Base Price</th>
                      <th>Capacity</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flights.map((flight) => {
                      const seatsLeft = 80 - flight.bookedSeats.length;
                      return (
                        <tr key={flight.id}>
                          <td><span className="badge bg-primary-subtle text-primary font-monospace px-2 py-1.5">{flight.id}</span></td>
                          <td>
                            <div className="fw-bold text-navy">{flight.airline}</div>
                            <span className="badge bg-secondary-subtle text-secondary font-monospace">{flight.flightNo}</span>
                          </td>
                          <td>
                            <div className="fw-semibold small">{flight.source} → {flight.destination}</div>
                          </td>
                          <td>
                            <div>{flight.date}</div>
                            <span className="small text-muted">{flight.departureTime}</span>
                          </td>
                          <td><strong className="text-primary">${flight.price}</strong></td>
                          <td>
                            <div className="small">{seatsLeft} / 80 available</div>
                          </td>
                          <td className="text-center">
                            <div className="d-flex gap-2 justify-content-center">
                              <button 
                                onClick={() => handleEditClick(flight)} 
                                className="btn btn-outline-primary btn-sm"
                                title="Edit Flight Details"
                              >
                                <i className="fa-solid fa-pen-to-square"></i> Edit
                              </button>
                              <button 
                                onClick={() => onDeleteFlight(flight.id)} 
                                className="btn btn-outline-danger btn-sm"
                                title="Delete Flight"
                              >
                                <i className="fa-solid fa-trash-can"></i> Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
