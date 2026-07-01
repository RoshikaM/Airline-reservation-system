import React from 'react';

export default function ManageUsersView({ users, onToggleRole, onDeleteUser, onNavigate }) {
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
              <button onClick={() => onNavigate('manage-flights')} className="btn nav-link text-start border-0 bg-transparent py-2.5">
                <i className="fa-solid fa-plane"></i> Manage Flights
              </button>
              <button onClick={() => onNavigate('manage-users')} className="btn nav-link active text-start border-0 bg-transparent py-2.5">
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
              <h2 className="fw-bold text-navy mb-1">Manage Users</h2>
              <p className="text-muted small mb-0">View user logins, adjust account roles (customer/admin), or remove inactive profile settings.</p>
            </div>
          </div>

          <div className="card border-0 rounded-4 shadow-sm p-4 bg-white">
            <h4 className="fw-bold mb-4 text-navy"><i className="fa-solid fa-users-gear text-primary me-2"></i> Registered Accounts</h4>
            
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr className="table-light">
                    <th>User ID</th>
                    <th>Name / Contacts</th>
                    <th>Passport</th>
                    <th>Frequent Flyer No</th>
                    <th>Role</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td><span className="badge bg-primary-subtle text-primary font-monospace px-2 py-1.5">{user.id}</span></td>
                      <td>
                        <div className="fw-bold text-navy">{user.name}</div>
                        <span className="small text-muted">{user.email}</span>
                        <div className="small text-muted" style={{ fontSize: '0.75rem' }}>{user.phone}</div>
                      </td>
                      <td>
                        <span className="font-monospace">{user.passport}</span>
                      </td>
                      <td>
                        <code className="text-navy font-monospace">{user.frequentFlyerNo}</code>
                      </td>
                      <td>
                        <span className={`badge ${
                          user.role === 'admin' ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success'
                        } fw-bold`}>
                          {user.role.toUpperCase()}
                        </span>
                      </td>
                      <td className="text-center">
                        <div className="d-flex gap-2 justify-content-center">
                          <button 
                            onClick={() => onToggleRole(user.id)} 
                            className="btn btn-outline-primary btn-sm fw-semibold"
                            title="Toggle User/Admin Role"
                          >
                            <i className="fa-solid fa-arrows-spin me-1"></i> Toggle Role
                          </button>
                          <button 
                            onClick={() => onDeleteUser(user.id)} 
                            disabled={user.email === 'admin@skyfly.com'} // Protect primary admin account
                            className="btn btn-outline-danger btn-sm fw-semibold"
                            title="Delete Account"
                          >
                            <i className="fa-solid fa-trash-can"></i> Delete
                          </button>
                        </div>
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
  );
}
