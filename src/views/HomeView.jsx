import React, { useState } from 'react';
import { POPULAR_DESTINATIONS } from '../mockData';

export default function HomeView({ onSearchFlights, onNavigate }) {
  const [source, setSource] = useState('New York (JFK)');
  const [destination, setDestination] = useState('London (LHR)');
  const [date, setDate] = useState('2026-07-10');
  const [passengers, setPassengers] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchFlights({ source, destination, date, passengers });
  };

  const destinations = POPULAR_DESTINATIONS;

  const sources = ["New York (JFK)", "London (LHR)", "Tokyo (HND)", "Paris (CDG)", "Singapore (SIN)"];
  const dests = ["London (LHR)", "New York (JFK)", "Paris (CDG)", "Tokyo (HND)", "Singapore (SIN)", "Maldives (MLE)"];

  return (
    <div className="animate-fade-in">
      {/* Hero Banner */}
      <div 
        className="hero-banner" 
        style={{ backgroundImage: `url('/hero_airplane.png')` }}
      >
        <div className="hero-overlay"></div>
        <div className="container hero-content text-start py-5">
          <div className="row">
            <div className="col-lg-7 py-5">
              <span className="badge bg-primary px-3 py-2 mb-3 text-uppercase fw-semibold" style={{ letterSpacing: '1px' }}>
                Welcome to SkyFly Airlines
              </span>
              <h1 className="display-4 fw-bold text-white mb-3">
                Fly Higher, Explore Farther
              </h1>
              <p className="lead text-white-50 mb-4 col-md-10">
                Experience world-class service, state-of-the-art aircrafts, and direct connections to the world's most breathtaking destinations.
              </p>
              <div className="d-flex gap-3">
                <a href="#popular-destinations" className="btn btn-primary btn-lg px-4 py-2 fw-semibold">
                  Explore Destinations
                </a>
                <button 
                  onClick={() => onNavigate('dashboard')} 
                  className="btn btn-outline-light btn-lg px-4 py-2 fw-semibold"
                >
                  My Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flight Search Form Panel */}
      <div className="container flight-search-container">
        <div className="glass-card p-4 p-md-5">
          <h3 className="mb-4 fw-bold text-navy text-center text-md-start">
            <i className="fa-solid fa-paper-plane text-primary me-2"></i> Book Your Next Flight
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label fw-semibold text-muted small">From</label>
                <div className="search-input-group">
                  <i className="fa-solid fa-plane-departure"></i>
                  <select 
                    className="form-select" 
                    value={source} 
                    onChange={(e) => setSource(e.target.value)}
                    required
                  >
                    {sources.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="col-md-3">
                <label className="form-label fw-semibold text-muted small">To</label>
                <div className="search-input-group">
                  <i className="fa-solid fa-plane-arrival"></i>
                  <select 
                    className="form-select" 
                    value={destination} 
                    onChange={(e) => setDestination(e.target.value)}
                    required
                  >
                    {dests.map(d => (
                      <option key={d} value={d} disabled={d === source}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-md-3">
                <label className="form-label fw-semibold text-muted small">Departure Date</label>
                <div className="search-input-group">
                  <i className="fa-solid fa-calendar-day"></i>
                  <input 
                    type="date" 
                    className="form-control" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)}
                    required 
                  />
                </div>
              </div>
              <div className="col-md-3">
                <label className="form-label fw-semibold text-muted small">Passengers</label>
                <div className="search-input-group">
                  <i className="fa-solid fa-users"></i>
                  <input 
                    type="number" 
                    className="form-control" 
                    min="1" 
                    max="10" 
                    value={passengers} 
                    onChange={(e) => setPassengers(parseInt(e.target.value))}
                    required 
                  />
                </div>
              </div>
              <div className="col-12 mt-4 text-end">
                <button type="submit" className="btn btn-primary btn-lg px-5 py-3 fw-bold text-uppercase w-100 w-md-auto">
                  Search Flights <i className="fa-solid fa-arrow-right ms-2"></i>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Popular Destinations */}
      <div id="popular-destinations" className="container py-5 my-5">
        <div className="text-center mb-5">
          <span className="text-primary fw-bold text-uppercase small" style={{ letterSpacing: '2px' }}>
            Inspiration for your next trip
          </span>
          <h2 className="display-6 fw-bold mt-2">Popular Destinations</h2>
          <p className="text-muted col-md-6 mx-auto">
            Choose from our most requested travel spots with top ratings and competitive flight options available daily.
          </p>
        </div>

        <div className="row g-4">
          {destinations.map((dest) => (
            <div className="col-md-6 col-lg-3" key={dest.id}>
              <div className="dest-card h-100">
                <div className="dest-card-img-wrapper">
                  <img src={dest.image} alt={dest.name} className="dest-card-img" />
                  <span className="dest-card-badge">From ${dest.startingPrice}</span>
                </div>
                <div className="card-body p-4 text-start">
                  <h5 className="fw-bold mb-1 text-navy">{dest.name}</h5>
                  <p className="text-primary small mb-3 fw-semibold">{dest.tagline}</p>
                  <p className="text-muted small mb-0 card-text-truncate">{dest.description}</p>
                </div>
                <div className="card-footer p-4 pt-0 bg-transparent border-0 text-start">
                  <button 
                    onClick={() => {
                      setDestination(dest.name.includes("Maldives") ? "Maldives (MLE)" : dest.name.includes("Tokyo") ? "Tokyo (HND)" : dest.name.includes("Paris") ? "Paris (CDG)" : "New York (JFK)");
                      const targetDest = dest.name.includes("Maldives") ? "Maldives (MLE)" : dest.name.includes("Tokyo") ? "Tokyo (HND)" : dest.name.includes("Paris") ? "Paris (CDG)" : "New York (JFK)";
                      const targetSource = targetDest === "New York (JFK)" ? "London (LHR)" : "New York (JFK)";
                      onSearchFlights({ source: targetSource, destination: targetDest, date: '2026-07-10', passengers: 1 });
                    }} 
                    className="btn btn-outline-primary btn-sm w-100 fw-semibold"
                  >
                    Find Flights
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mini Banner / Services Showcase */}
      <div className="bg-light py-5 border-top border-bottom">
        <div className="container text-center py-3">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-3">
                <div className="text-primary mb-3"><i className="fa-solid fa-shield-halved fa-2x"></i></div>
                <h5 className="fw-bold">Safe & Secure Travel</h5>
                <p className="text-muted small">Multi-layered health precautions and highly vetted flight crews keep you safe.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3">
                <div className="text-primary mb-3"><i className="fa-solid fa-clock-history fa-2x"></i></div>
                <h5 className="fw-bold">Punctuality Leader</h5>
                <p className="text-muted small">Recognized consistently for 98%+ on-time departures globally.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3">
                <div className="text-primary mb-3"><i className="fa-solid fa-award fa-2x"></i></div>
                <h5 className="fw-bold">Award-Winning Service</h5>
                <p className="text-muted small">Five-star dining, premium lie-flat seating, and top-tier hospitality.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
