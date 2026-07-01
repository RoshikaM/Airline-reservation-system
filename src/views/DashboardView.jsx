import React from 'react';

export default function DashboardView({ user, bookings, flights, onNavigate, onCancelBooking, onViewTicket }) {
  // Get all bookings for the active user
  const userBookings = bookings.filter(b => b.userId === user.id);

  // Divide bookings into Upcoming and Recent/Cancelled
  const upcomingBookings = userBookings.filter(b => b.status === 'Confirmed');
  const recentBookings = userBookings.filter(b => b.status !== 'Confirmed');

  // Helper to resolve flight info
  const getFlightInfo = (flightId) => {
    return flights.find(f => f.id === flightId) || {};
  };

  // Mock Flight Status Cards
  const mockStatusList = [
    { id: "SA-101", status: "On Time", gate: "B12", remark: "Boarding soon" },
    { id: "TA-204", status: "Delayed", gate: "A04", remark: "Delayed by 20 mins" },
    { id: "EC-901", status: "Scheduled", gate: "C22", remark: "Gate opens in 1 hr" }
  ];

  return (
    <div className="container page-container animate-fade-in">
      {/* Welcome Banner */}
      <div className="card border-0 rounded-4 shadow-sm p-4 mb-4" style={{ background: 'linear-gradient(135deg, var(--primary-navy) 0%, var(--primary-blue) 100%)', color: 'var(--white)' }}>
        <div className="row align-items-center">
          <div className="col-md-8 text-center text-md-start">
            <h2 className="text-white fw-bold mb-2">Welcome Back, {user.name}!</h2>
            <p className="text-white-50 mb-0">
              SkyFly Member Tier: <span className="text-warning fw-bold"><i className="fa-solid fa-crown me-1"></i>Silver</span> | Frequent Flyer ID: <code>{user.frequentFlyerNo}</code>
            </p>
          </div>
          <div className="col-md-4 text-center text-md-end mt-3 mt-md-0">
            <button onClick={() => onNavigate('search')} className="btn btn-warning fw-bold px-4 py-2 text-uppercase">
              <i className="fa-solid fa-magnifying-glass me-2"></i> Book A Flight
            </button>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Bookings Section */}
        <div className="col-lg-8">
          {/* Upcoming Bookings */}
          <div className="card border-0 rounded-4 shadow-sm p-4 mb-4 bg-white">
            <h4 className="fw-bold mb-4"><i className="fa-solid fa-plane-departure text-primary me-2"></i> Upcoming Bookings</h4>
            {upcomingBookings.length === 0 ? (
              <div className="text-center py-5">
                <div className="text-muted mb-3"><i className="fa-solid fa-ticket-simple fa-3x"></i></div>
                <h5 className="fw-semibold">No upcoming trips</h5>
                <p className="text-muted small col-md-8 mx-auto mb-4">You don't have any upcoming flights scheduled. Ready to book your next adventure?</p>
                <button onClick={() => onNavigate('search')} className="btn btn-primary btn-sm px-4 py-2">
                  Browse Flights Now
                </button>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr className="table-light">
                      <th>Booking Ref</th>
                      <th>Route</th>
                      <th>Flight</th>
                      <th>Departure Date</th>
                      <th>Seat</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingBookings.map((b) => {
                      const flight = getFlightInfo(b.flightId);
                      return (
                        <tr key={b.id}>
                          <td><span className="badge bg-primary-subtle text-primary fw-bold font-monospace">{b.id}</span></td>
                          <td>
                            <div className="fw-semibold">{flight.source} → {flight.destination}</div>
                            <span className="small text-muted">{flight.airline}</span>
                          </td>
                          <td><code className="text-navy">{flight.flightNo}</code></td>
                          <td>
                            <div>{flight.date}</div>
                            <span className="small text-muted">{flight.departureTime}</span>
                          </td>
                          <td><span className="badge bg-secondary">{b.seatsSelected.join(', ')}</span></td>
                          <td>
                            <div className="d-flex gap-2">
                              <button onClick={() => onViewTicket(b)} className="btn btn-outline-primary btn-sm fw-semibold">
                                <i className="fa-solid fa-expand me-1"></i> View Ticket
                              </button>
                              <button onClick={() => onCancelBooking(b.id)} className="btn btn-outline-danger btn-sm fw-semibold">
                                <i className="fa-solid fa-xmark me-1"></i> Cancel
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Booking History */}
          <div className="card border-0 rounded-4 shadow-sm p-4 bg-white">
            <h4 className="fw-bold mb-4"><i className="fa-solid fa-clock-rotate-left text-primary me-2"></i> Recent / Cancelled Bookings</h4>
            {recentBookings.length === 0 ? (
              <p className="text-muted small text-center mb-0 py-3">No past or cancelled bookings in your profile history.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr className="table-light">
                      <th>Ref</th>
                      <th>Route</th>
                      <th>Departure</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((b) => {
                      const flight = getFlightInfo(b.flightId);
                      return (
                        <tr key={b.id}>
                          <td><span className="badge bg-light text-secondary font-monospace">{b.id}</span></td>
                          <td>
                            <div className="small fw-semibold">{flight.source} → {flight.destination}</div>
                            <span className="small text-muted" style={{ fontSize: '0.75rem' }}>{flight.airline}</span>
                          </td>
                          <td style={{ fontSize: '0.85rem' }}>{flight.date}</td>
                          <td style={{ fontSize: '0.85rem' }}>${b.totalAmount}</td>
                          <td>
                            <span className={`badge ${b.status === 'Cancelled' ? 'bg-danger-subtle text-danger' : 'bg-secondary-subtle text-secondary'}`}>
                              {b.status}
                            </span>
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

        {/* Flight Status Cards & Quick Profile Section */}
        <div className="col-lg-4">
          <div className="card border-0 rounded-4 shadow-sm p-4 mb-4 bg-white">
            <h4 className="fw-bold mb-4"><i className="fa-solid fa-radar text-primary me-2"></i> Flight Status Radar</h4>
            <div className="d-grid gap-3">
              {mockStatusList.map((st) => {
                const isDelayed = st.status === "Delayed";
                return (
                  <div key={st.id} className="p-3 border rounded-3 d-flex justify-content-between align-items-center">
                    <div>
                      <div className="fw-bold text-navy">{st.id}</div>
                      <span className="small text-muted">Gate: <strong className="text-dark">{st.gate}</strong></span>
                      <p className="small text-muted mb-0 mt-1" style={{ fontSize: '0.75rem' }}>{st.remark}</p>
                    </div>
                    <div className="text-end">
                      <span className={`badge ${isDelayed ? 'bg-danger' : st.status === 'On Time' ? 'bg-success' : 'bg-primary'} fw-semibold`}>
                        {st.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <hr />
            <div className="text-center">
              <span className="small text-muted"><i className="fa-solid fa-rotate me-1 text-primary"></i> Last updated just now.</span>
            </div>
          </div>

          <div className="card border-0 rounded-4 shadow-sm p-4 bg-white text-center">
            <div className="d-flex flex-column align-items-center">
              <div className="bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                <i className="fa-solid fa-user fa-3x"></i>
              </div>
              <h5 className="fw-bold mb-1">{user.name}</h5>
              <p className="text-muted small mb-3">{user.email}</p>
              <div className="w-100 bg-light p-3 rounded-3 mb-3 text-start small">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Passport:</span>
                  <span className="fw-semibold text-navy">{user.passport}</span>
                </div>
                <div className="d-flex justify-content-between mb-0">
                  <span className="text-muted">Phone:</span>
                  <span className="fw-semibold text-navy">{user.phone}</span>
                </div>
              </div>
              <button onClick={() => onNavigate('profile')} className="btn btn-outline-primary btn-sm w-100 fw-semibold">
                <i className="fa-solid fa-user-gear me-1"></i> Edit Profile Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
