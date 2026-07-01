import React from 'react';

export default function MyBookingsView({ user, bookings, flights, onCancelBooking, onViewTicket }) {
  // Get all bookings for the active user
  const userBookings = bookings.filter(b => b.userId === user.id);

  // Helper to resolve flight info
  const getFlightInfo = (flightId) => {
    return flights.find(f => f.id === flightId) || {};
  };

  return (
    <div className="container page-container animate-fade-in">
      <div className="text-center mb-5">
        <h2 className="fw-bold">My Bookings</h2>
        <p className="text-muted">View your current flight reservations, history, and cancel active schedules.</p>
      </div>

      <div className="card border-0 rounded-4 shadow-sm p-4 bg-white">
        <h4 className="fw-bold mb-4 text-navy"><i className="fa-solid fa-plane text-primary me-2"></i> Reservation History</h4>
        
        {userBookings.length === 0 ? (
          <div className="text-center py-5">
            <div className="text-muted mb-3"><i className="fa-solid fa-receipt fa-3x"></i></div>
            <h5 className="fw-semibold">No bookings found</h5>
            <p className="text-muted small col-md-8 mx-auto mb-4">You have not booked any flight tickets yet under this profile.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr className="table-light">
                  <th>Booking ID</th>
                  <th>Airline / Route</th>
                  <th>Flight Details</th>
                  <th>Departure Schedule</th>
                  <th>Seats</th>
                  <th>Fare Total</th>
                  <th>Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {userBookings.map((b) => {
                  const flight = getFlightInfo(b.flightId);
                  const isConfirmed = b.status === 'Confirmed';
                  
                  return (
                    <tr key={b.id}>
                      <td>
                        <span className="badge bg-primary-subtle text-primary font-monospace fw-bold px-2 py-1.5">{b.id}</span>
                      </td>
                      <td>
                        <div className="fw-bold text-navy">{flight.airline}</div>
                        <span className="small text-muted">{flight.source?.split(' ')[0]} → {flight.destination?.split(' ')[0]}</span>
                      </td>
                      <td>
                        <code className="text-navy">{flight.flightNo}</code>
                        <div className="small text-muted" style={{ fontSize: '0.75rem' }}>{flight.class}</div>
                      </td>
                      <td>
                        <div>{flight.date}</div>
                        <span className="small text-muted">{flight.departureTime}</span>
                      </td>
                      <td>
                        <span className="badge bg-secondary font-monospace">{b.seatsSelected?.join(', ')}</span>
                      </td>
                      <td>
                        <strong className="text-primary">${b.totalAmount}</strong>
                        <div className="small text-muted" style={{ fontSize: '0.75rem' }}>Via {b.paymentMethod}</div>
                      </td>
                      <td>
                        <span className={`badge ${
                          b.status === 'Confirmed' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'
                        } fw-semibold`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="text-center">
                        <div className="d-flex gap-2 justify-content-center">
                          {isConfirmed ? (
                            <>
                              <button 
                                onClick={() => onViewTicket(b)} 
                                className="btn btn-outline-primary btn-sm fw-semibold"
                                title="View Boarding Ticket"
                              >
                                <i className="fa-solid fa-ticket me-1"></i> View Ticket
                              </button>
                              <button 
                                onClick={() => onCancelBooking(b.id)} 
                                className="btn btn-outline-danger btn-sm fw-semibold"
                                title="Cancel Booking"
                              >
                                <i className="fa-solid fa-xmark me-1"></i> Cancel
                              </button>
                            </>
                          ) : (
                            <span className="text-muted small" style={{ fontStyle: 'italic' }}>No actions available</span>
                          )}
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
    </div>
  );
}
