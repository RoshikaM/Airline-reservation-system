import React, { useState } from 'react';
import { INITIAL_FLIGHTS, INITIAL_USERS, INITIAL_BOOKINGS } from './mockData';

// Import Views
import HomeView from './views/HomeView';
import LoginView from './views/LoginView';
import RegisterView from './views/RegisterView';
import DashboardView from './views/DashboardView';
import SearchFlightsView from './views/SearchFlightsView';
import FlightDetailsView from './views/FlightDetailsView';
import PassengerDetailsView from './views/PassengerDetailsView';
import SeatSelectionView from './views/SeatSelectionView';
import PaymentView from './views/PaymentView';
import ConfirmationView from './views/ConfirmationView';
import MyBookingsView from './views/MyBookingsView';
import ProfileView from './views/ProfileView';
import AdminDashboardView from './views/AdminDashboardView';
import ManageFlightsView from './views/ManageFlightsView';
import ManageUsersView from './views/ManageUsersView';

export default function App() {
  // Global States (simulating DB tables)
  const [flights, setFlights] = useState(INITIAL_FLIGHTS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [currentUser, setCurrentUser] = useState(null);

  // Navigation & Booking progress states
  const [currentPage, setCurrentPage] = useState('home');
  const [searchCriteria, setSearchCriteria] = useState({
    source: 'New York (JFK)',
    destination: 'London (LHR)',
    date: '2026-07-10',
    passengers: 1
  });
  
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [passengersCount, setPassengersCount] = useState(1);
  const [tempPassengersList, setTempPassengersList] = useState([]);
  const [tempSeatsSelected, setTempSeatsSelected] = useState([]);
  const [currentConfirmationBooking, setCurrentConfirmationBooking] = useState(null);
  
  // Login redirection memory
  const [redirectPageAfterLogin, setRedirectPageAfterLogin] = useState(null);

  // Auth Operations
  const handleLogin = (email, password) => {
    const matched = users.find(u => u.email === email && u.password === password);
    if (matched) {
      setCurrentUser(matched);
      if (redirectPageAfterLogin) {
        setCurrentPage(redirectPageAfterLogin);
        setRedirectPageAfterLogin(null);
      } else {
        setCurrentPage(matched.role === 'admin' ? 'admin-dashboard' : 'dashboard');
      }
      return true;
    }
    return false;
  };

  const handleRegister = (newUser) => {
    const exists = users.some(u => u.email === newUser.email);
    if (exists) return false;
    
    const userWithId = {
      id: `USR-${Math.floor(100 + Math.random() * 900)}`,
      ...newUser
    };
    
    setUsers([...users, userWithId]);
    setCurrentUser(userWithId);
    if (redirectPageAfterLogin) {
      setCurrentPage(redirectPageAfterLogin);
      setRedirectPageAfterLogin(null);
    } else {
      setCurrentPage('dashboard');
    }
    return true;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
    setSelectedFlight(null);
    setTempPassengersList([]);
    setTempSeatsSelected([]);
    setRedirectPageAfterLogin(null);
  };

  const handleUpdateProfile = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);
  };

  // Search & Booking Actions
  const handleSearchFlights = (criteria) => {
    setSearchCriteria(criteria);
    setCurrentPage('search');
  };

  const handleSelectFlight = (flight, passengersCount) => {
    setSelectedFlight(flight);
    setPassengersCount(passengersCount);
    setCurrentPage('flight-details');
  };

  const handleProceedToPassengers = () => {
    if (!currentUser) {
      setRedirectPageAfterLogin('passenger-details');
      setCurrentPage('login');
    } else {
      setCurrentPage('passenger-details');
    }
  };

  const handleProceedToSeats = (passengersList) => {
    setTempPassengersList(passengersList);
    setCurrentPage('seat-selection');
  };

  const handleProceedToPayment = (selectedSeats) => {
    setTempSeatsSelected(selectedSeats);
    setCurrentPage('payment');
  };

  const handleCompleteBooking = (paymentMethod) => {
    // Generate bookings
    const newBookings = tempPassengersList.map((passenger, idx) => {
      const seat = tempSeatsSelected[idx];
      return {
        id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
        flightId: selectedFlight.id,
        userId: currentUser.id,
        passengerName: passenger.name,
        age: passenger.age,
        gender: passenger.gender,
        passportNumber: passenger.passportNumber,
        contactNumber: passenger.contactNumber,
        seatsSelected: [seat],
        totalAmount: selectedFlight.price,
        paymentMethod: paymentMethod,
        paymentStatus: paymentMethod === 'Cash' ? 'Pending' : 'Paid',
        status: 'Confirmed',
        bookingDate: new Date().toISOString().split('T')[0]
      };
    });

    // Add bookings to state
    setBookings([...bookings, ...newBookings]);

    // Update flight's booked seats list
    const updatedFlights = flights.map(f => {
      if (f.id === selectedFlight.id) {
        return {
          ...f,
          bookedSeats: [...f.bookedSeats, ...tempSeatsSelected]
        };
      }
      return f;
    });
    setFlights(updatedFlights);

    // Save primary booking to view boarding pass confirmation
    setCurrentConfirmationBooking(newBookings[0]);
    setCurrentPage('confirmation');
  };

  const handleCancelBooking = (bookingId) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    // Set status to Cancelled
    setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: 'Cancelled' } : b));

    // Release seats
    const updatedFlights = flights.map(f => {
      if (f.id === booking.flightId) {
        return {
          ...f,
          bookedSeats: f.bookedSeats.filter(seat => !booking.seatsSelected.includes(seat))
        };
      }
      return f;
    });
    setFlights(updatedFlights);
  };

  const handleViewTicket = (booking) => {
    setCurrentConfirmationBooking(booking);
    setCurrentPage('confirmation');
  };

  // Admin CRUD Actions
  const handleAddFlight = (newFlight) => {
    setFlights([...flights, newFlight]);
  };

  const handleUpdateFlight = (updatedFlight) => {
    setFlights(flights.map(f => f.id === updatedFlight.id ? updatedFlight : f));
  };

  const handleDeleteFlight = (flightId) => {
    setFlights(flights.filter(f => f.id !== flightId));
  };

  const handleToggleRole = (userId) => {
    setUsers(users.map(u => u.id === userId ? { ...u, role: u.role === 'admin' ? 'customer' : 'admin' } : u));
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 shadow-sm border-bottom sticky-top">
        <div className="container">
          <button 
            onClick={() => setCurrentPage('home')} 
            className="navbar-brand border-0 bg-transparent"
          >
            <i className="fa-solid fa-plane-departure text-primary me-2"></i>
            Sky<span>Fly</span>
          </button>
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <button 
                  onClick={() => setCurrentPage('home')} 
                  className={`nav-link border-0 bg-transparent ${currentPage === 'home' ? 'active' : ''}`}
                >
                  Home
                </button>
              </li>
              <li className="nav-item">
                <button 
                  onClick={() => setCurrentPage('search')} 
                  className={`nav-link border-0 bg-transparent ${currentPage === 'search' ? 'active' : ''}`}
                >
                  Search Flights
                </button>
              </li>
              {currentUser && currentUser.role === 'customer' && (
                <>
                  <li className="nav-item">
                    <button 
                      onClick={() => setCurrentPage('dashboard')} 
                      className={`nav-link border-0 bg-transparent ${currentPage === 'dashboard' ? 'active' : ''}`}
                    >
                      Dashboard
                    </button>
                  </li>
                  <li className="nav-item">
                    <button 
                      onClick={() => setCurrentPage('my-bookings')} 
                      className={`nav-link border-0 bg-transparent ${currentPage === 'my-bookings' ? 'active' : ''}`}
                    >
                      My Bookings
                    </button>
                  </li>
                  <li className="nav-item">
                    <button 
                      onClick={() => setCurrentPage('profile')} 
                      className={`nav-link border-0 bg-transparent ${currentPage === 'profile' ? 'active' : ''}`}
                    >
                      Profile
                    </button>
                  </li>
                </>
              )}
              {currentUser && currentUser.role === 'admin' && (
                <>
                  <li className="nav-item">
                    <button 
                      onClick={() => setCurrentPage('admin-dashboard')} 
                      className={`nav-link border-0 bg-transparent ${currentPage === 'admin-dashboard' || currentPage === 'manage-flights' || currentPage === 'manage-users' ? 'active' : ''}`}
                    >
                      Admin Panel
                    </button>
                  </li>
                </>
              )}
            </ul>
            
            <div className="d-flex align-items-center gap-2">
              {currentUser ? (
                <>
                  <span className="small text-muted me-2 d-none d-md-inline">
                    Hello, <strong>{currentUser.name}</strong> ({currentUser.role})
                  </span>
                  <button onClick={handleLogout} className="btn btn-outline-danger px-4 fw-semibold rounded-3">
                    <i className="fa-solid fa-arrow-right-from-bracket me-1"></i> Logout
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => setCurrentPage('login')} className="btn btn-outline-primary px-4 fw-semibold rounded-3">
                    Login
                  </button>
                  <button onClick={() => setCurrentPage('register')} className="btn btn-primary px-4 fw-bold rounded-3">
                    Register
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main View Container */}
      <main className="flex-grow-1">
        {currentPage === 'home' && (
          <HomeView onSearchFlights={handleSearchFlights} onNavigate={setCurrentPage} />
        )}
        {currentPage === 'login' && (
          <LoginView onLogin={handleLogin} onNavigate={setCurrentPage} />
        )}
        {currentPage === 'register' && (
          <RegisterView onRegister={handleRegister} onNavigate={setCurrentPage} />
        )}
        {currentPage === 'dashboard' && currentUser && (
          <DashboardView 
            user={currentUser} 
            bookings={bookings} 
            flights={flights} 
            onNavigate={setCurrentPage} 
            onCancelBooking={handleCancelBooking}
            onViewTicket={handleViewTicket}
          />
        )}
        {currentPage === 'search' && (
          <SearchFlightsView 
            initialCriteria={searchCriteria} 
            flights={flights} 
            onSelectFlight={handleSelectFlight} 
          />
        )}
        {currentPage === 'flight-details' && selectedFlight && (
          <FlightDetailsView 
            flight={selectedFlight} 
            passengersCount={passengersCount} 
            onProceedToPassengers={handleProceedToPassengers}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'passenger-details' && selectedFlight && (
          <PassengerDetailsView 
            passengersCount={passengersCount} 
            defaultUser={currentUser} 
            onProceedToSeats={handleProceedToSeats}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'seat-selection' && selectedFlight && (
          <SeatSelectionView 
            flight={selectedFlight} 
            passengersCount={passengersCount} 
            onProceedToPayment={handleProceedToPayment}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'payment' && selectedFlight && (
          <PaymentView 
            flight={selectedFlight} 
            passengersCount={passengersCount} 
            seatsSelected={tempSeatsSelected} 
            onCompleteBooking={handleCompleteBooking}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'confirmation' && currentConfirmationBooking && (
          <ConfirmationView 
            booking={currentConfirmationBooking} 
            flights={flights} 
            onNavigate={setCurrentPage} 
          />
        )}
        {currentPage === 'my-bookings' && currentUser && (
          <MyBookingsView 
            user={currentUser} 
            bookings={bookings} 
            flights={flights} 
            onCancelBooking={handleCancelBooking}
            onViewTicket={handleViewTicket}
          />
        )}
        {currentPage === 'profile' && currentUser && (
          <ProfileView 
            user={currentUser} 
            onUpdateProfile={handleUpdateProfile} 
          />
        )}
        {currentPage === 'admin-dashboard' && currentUser?.role === 'admin' && (
          <AdminDashboardView 
            flights={flights} 
            users={users} 
            bookings={bookings} 
            onNavigate={setCurrentPage} 
          />
        )}
        {currentPage === 'manage-flights' && currentUser?.role === 'admin' && (
          <ManageFlightsView 
            flights={flights} 
            onAddFlight={handleAddFlight} 
            onUpdateFlight={handleUpdateFlight} 
            onDeleteFlight={handleDeleteFlight} 
            onNavigate={setCurrentPage} 
          />
        )}
        {currentPage === 'manage-users' && currentUser?.role === 'admin' && (
          <ManageUsersView 
            users={users} 
            onToggleRole={handleToggleRole} 
            onDeleteUser={handleDeleteUser} 
            onNavigate={setCurrentPage} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-5 text-white-50">
        <div className="container">
          <div className="row g-4 text-start">
            <div className="col-lg-4 col-md-6">
              <h5 className="fw-bold mb-3"><i className="fa-solid fa-plane-departure text-primary me-2"></i> SkyFly Airlines</h5>
              <p className="small">We fly daily to over 150 destinations worldwide, delivering premium comfort, Punctual flights, and excellent services.</p>
              <div className="d-flex gap-3 mt-3">
                <a href="#" onClick={(e) => e.preventDefault()} className="text-white-50"><i className="fa-brands fa-facebook fa-lg"></i></a>
                <a href="#" onClick={(e) => e.preventDefault()} className="text-white-50"><i className="fa-brands fa-instagram fa-lg"></i></a>
                <a href="#" onClick={(e) => e.preventDefault()} className="text-white-50"><i className="fa-brands fa-x-twitter fa-lg"></i></a>
                <a href="#" onClick={(e) => e.preventDefault()} className="text-white-50"><i className="fa-brands fa-youtube fa-lg"></i></a>
              </div>
            </div>
            
            <div className="col-lg-2 col-md-6 col-6">
              <h5 className="fw-bold mb-3 small text-uppercase">Book & Manage</h5>
              <ul className="list-unstyled small d-grid gap-2">
                <li><button onClick={() => setCurrentPage('search')} className="btn p-0 border-0 bg-transparent text-white-50 small text-start">Search Flights</button></li>
                <li><button onClick={() => { if (currentUser) { setCurrentPage('dashboard'); } else { setCurrentPage('login'); } }} className="btn p-0 border-0 bg-transparent text-white-50 small text-start">My Boarding Pass</button></li>
                <li><a href="#" onClick={(e) => e.preventDefault()}>Flight Status</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()}>Baggage Policy</a></li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-6 col-6">
              <h5 className="fw-bold mb-3 small text-uppercase">Services</h5>
              <ul className="list-unstyled small d-grid gap-2">
                <li><a href="#" onClick={(e) => e.preventDefault()}>In-flight Dining</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()}>Travel Classes</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()}>Frequent Flyer Club</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()}>Cargo Operations</a></li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6">
              <h5 className="fw-bold mb-3 small text-uppercase">Newsletter</h5>
              <p className="small">Subscribe to receive exclusive deals, travel inspiration, and flight schedule announcements.</p>
              <div className="input-group">
                <input type="email" className="form-control bg-dark border-secondary text-white small" placeholder="Enter your email" />
                <button className="btn btn-primary fw-bold" type="button">Join</button>
              </div>
            </div>
          </div>
          
          <hr className="my-4 border-secondary" />
          
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small text-white-50">
            <p className="mb-0">&copy; 2026 SkyFly Airlines. All rights reserved.</p>
            <div className="d-flex gap-3 mt-2 mt-md-0">
              <a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Cookie Preferences</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
