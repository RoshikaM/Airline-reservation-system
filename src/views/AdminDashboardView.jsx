import React from 'react';

export default function AdminDashboardView({ flights, users, bookings, onNavigate }) {
  // Calculations
  const totalFlights = flights.length;
  const totalUsers = users.length;
  const totalBookings = bookings.length;
  
  // Sum up revenue for Paid bookings
  const revenue = bookings
    .filter(b => b.status === 'Confirmed' || b.paymentStatus === 'Paid')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  // Predefined recent booking lists
  const recentBookingsList = bookings.slice(-5).reverse();

  return (
    <div className="container-fluid animate-fade-in">
      <div className="row">
        {/* Admin Left Sidebar */}
        <div className="col-md-3 col-lg-2 px-0">
          <div className="admin-sidebar d-flex flex-column">
            <h5 className="fw-bold px-4 mb-4 text-white-50"><i className="fa-solid fa-toolbox me-2"></i> Admin Panel</h5>
            <nav className="nav flex-column flex-grow-1">
              <button onClick={() => onNavigate('admin-dashboard')} className="btn nav-link active text-start border-0 bg-transparent py-2.5">
                <i className="fa-solid fa-chart-line"></i> Dashboard
              </button>
              <button onClick={() => onNavigate('manage-flights')} className="btn nav-link text-start border-0 bg-transparent py-2.5">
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

        {/* Admin Main Content Area */}
        <div className="col-md-9 col-lg-10 p-4 text-start">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold text-navy mb-1">Admin Dashboard Overview</h2>
              <p className="text-muted small mb-0">System health, performance metrics, and flight load indicators.</p>
            </div>
            <button onClick={() => onNavigate('manage-flights')} className="btn btn-primary fw-bold text-uppercase">
              <i className="fa-solid fa-plus me-1"></i> Add New Flight
            </button>
          </div>

          {/* Cards Grid */}
          <div className="row g-3 mb-4">
            {/* Metric Card 1 */}
            <div className="col-md-6 col-lg-3">
              <div className="card admin-stat-card p-3">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <span className="text-muted small fw-semibold">Total Flights</span>
                    <h3 className="fw-bold text-navy mb-0 mt-1">{totalFlights}</h3>
                  </div>
                  <div className="admin-stat-icon text-primary bg-primary-subtle">
                    <i className="fa-solid fa-plane-departure"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Metric Card 2 */}
            <div className="col-md-6 col-lg-3">
              <div className="card admin-stat-card p-3">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <span className="text-muted small fw-semibold">Registered Users</span>
                    <h3 className="fw-bold text-navy mb-0 mt-1">{totalUsers}</h3>
                  </div>
                  <div className="admin-stat-icon text-success bg-success-subtle">
                    <i className="fa-solid fa-users"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Metric Card 3 */}
            <div className="col-md-6 col-lg-3">
              <div className="card admin-stat-card p-3">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <span className="text-muted small fw-semibold">Total Bookings</span>
                    <h3 className="fw-bold text-navy mb-0 mt-1">{totalBookings}</h3>
                  </div>
                  <div className="admin-stat-icon text-warning bg-warning-subtle">
                    <i className="fa-solid fa-ticket"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Metric Card 4 */}
            <div className="col-md-6 col-lg-3">
              <div className="card admin-stat-card p-3">
                <div className="d-flex align-items-center justify-content-between">
                  <div>
                    <span className="text-muted small fw-semibold">Total Revenue</span>
                    <h3 className="fw-bold text-navy mb-0 mt-1">${revenue.toLocaleString()}</h3>
                  </div>
                  <div className="admin-stat-icon text-danger bg-danger-subtle">
                    <i className="fa-solid fa-dollar-sign"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {/* SVG Analytic Chart */}
            <div className="col-lg-7">
              <div className="card border-0 rounded-4 shadow-sm p-4 bg-white h-100">
                <h5 className="fw-bold text-navy mb-3"><i className="fa-solid fa-chart-area text-primary me-2"></i> Revenue Analytics (Monthly)</h5>
                
                {/* SVG Chart */}
                <div className="text-center bg-light p-3 rounded-3 my-2">
                  <svg viewBox="0 0 500 200" className="w-100 h-auto" style={{ maxHeight: '180px' }}>
                    {/* Grid lines */}
                    <line x1="40" y1="20" x2="480" y2="20" stroke="#e2e8f0" strokeDasharray="3" />
                    <line x1="40" y1="70" x2="480" y2="70" stroke="#e2e8f0" strokeDasharray="3" />
                    <line x1="40" y1="120" x2="480" y2="120" stroke="#e2e8f0" strokeDasharray="3" />
                    <line x1="40" y1="170" x2="480" y2="170" stroke="#cbd5e1" strokeWidth="2" />

                    {/* Area shading */}
                    <path 
                      d="M 40 170 L 100 130 L 180 110 L 260 140 L 340 90 L 420 60 L 480 40 L 480 170 Z" 
                      fill="rgba(15, 98, 254, 0.15)"
                    />
                    
                    {/* Line chart */}
                    <path 
                      d="M 40 170 L 100 130 L 180 110 L 260 140 L 340 90 L 420 60 L 480 40" 
                      fill="none" 
                      stroke="var(--primary-blue)" 
                      strokeWidth="3"
                    />

                    {/* Data Points */}
                    <circle cx="40" cy="170" r="4" fill="var(--primary-navy)" />
                    <circle cx="100" cy="130" r="4" fill="var(--primary-navy)" />
                    <circle cx="180" cy="110" r="4" fill="var(--primary-navy)" />
                    <circle cx="260" cy="140" r="4" fill="var(--primary-navy)" />
                    <circle cx="340" cy="90" r="4" fill="var(--primary-navy)" />
                    <circle cx="420" cy="60" r="4" fill="var(--primary-navy)" />
                    <circle cx="480" cy="40" r="4" fill="var(--primary-navy)" />

                    {/* Labels */}
                    <text x="40" y="190" fontSize="9" textAnchor="middle" fill="#94a3b8">Jan</text>
                    <text x="100" y="190" fontSize="9" textAnchor="middle" fill="#94a3b8">Feb</text>
                    <text x="180" y="190" fontSize="9" textAnchor="middle" fill="#94a3b8">Mar</text>
                    <text x="260" y="190" fontSize="9" textAnchor="middle" fill="#94a3b8">Apr</text>
                    <text x="340" y="190" fontSize="9" textAnchor="middle" fill="#94a3b8">May</text>
                    <text x="420" y="190" fontSize="9" textAnchor="middle" fill="#94a3b8">Jun</text>
                    <text x="480" y="190" fontSize="9" textAnchor="middle" fill="#94a3b8">Jul</text>
                  </svg>
                </div>
                <div className="d-flex justify-content-between small text-muted mt-2">
                  <span>Estimated Total (YTD): <strong>$1.2M</strong></span>
                  <span className="text-success"><i className="fa-solid fa-arrow-up me-1"></i> +12% increase from 2025</span>
                </div>
              </div>
            </div>

            {/* Recent bookings Table */}
            <div className="col-lg-5">
              <div className="card border-0 rounded-4 shadow-sm p-4 bg-white h-100">
                <h5 className="fw-bold text-navy mb-3"><i className="fa-solid fa-receipt text-primary me-2"></i> Recent Booking Log</h5>
                <div className="table-responsive">
                  <table className="table table-hover align-middle small mb-0">
                    <thead>
                      <tr className="table-light">
                        <th>Ref</th>
                        <th>Passenger</th>
                        <th>Amount</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookingsList.map((b) => (
                        <tr key={b.id}>
                          <td><span className="badge bg-light text-secondary font-monospace">{b.id}</span></td>
                          <td>
                            <div className="fw-semibold">{b.passengerName}</div>
                            <span className="text-muted" style={{ fontSize: '0.7rem' }}>Seats: {b.seatsSelected.join(', ')}</span>
                          </td>
                          <td>${b.totalAmount}</td>
                          <td>
                            <span className={`badge ${
                              b.status === 'Confirmed' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'
                            } small`} style={{ fontSize: '0.7rem' }}>
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
