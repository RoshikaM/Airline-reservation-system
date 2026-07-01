import React, { useState } from 'react';

export default function PaymentView({ flight, passengersCount, seatsSelected, onCompleteBooking, onNavigate }) {
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  
  // Form fields for Card
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  
  // Form fields for UPI
  const [upiId, setUpiId] = useState('');

  const totalPrice = flight.price * passengersCount;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate transaction
    onCompleteBooking(paymentMethod);
  };

  return (
    <div className="container page-container animate-fade-in">
      <div className="row justify-content-center">
        {/* Payment Form Column */}
        <div className="col-lg-7 text-start">
          <div className="card border-0 rounded-4 shadow-sm p-4 bg-white mb-4">
            <h3 className="fw-bold text-navy mb-4"><i className="fa-solid fa-credit-card text-primary me-2"></i> Payment Options</h3>
            
            {/* Payment Method Selectors */}
            <div className="nav nav-pills nav-fill mb-4 p-1 bg-light rounded-3" id="pills-tab" role="tablist">
              {['Credit Card', 'Debit Card', 'UPI', 'Cash'].map(method => (
                <button
                  key={method}
                  className={`nav-link border-0 py-2.5 rounded-3 fw-bold small ${paymentMethod === method ? 'active bg-primary text-white' : 'text-muted'}`}
                  onClick={() => setPaymentMethod(method)}
                  type="button"
                >
                  <i className={`fa-solid ${
                    method === 'Credit Card' ? 'fa-credit-card' :
                    method === 'Debit Card' ? 'fa-id-card' :
                    method === 'UPI' ? 'fa-qrcode' : 'fa-money-bill-wave'
                  } me-1`}></i> {method}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {(paymentMethod === 'Credit Card' || paymentMethod === 'Debit Card') && (
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-muted">Cardholder Name <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      placeholder="e.g. JOHN DOE"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-muted">Card Number <span className="text-danger">*</span></label>
                    <div className="input-group">
                      <span className="input-group-text bg-light"><i className="fa-solid fa-credit-card text-muted"></i></span>
                      <input 
                        type="text" 
                        className="form-control bg-light" 
                        placeholder="1111-2222-3333-4444"
                        maxLength="19"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Expiry Date <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      placeholder="MM/YY"
                      maxLength="5"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">CVV <span className="text-danger">*</span></label>
                    <input 
                      type="password" 
                      className="form-control bg-light" 
                      placeholder="•••"
                      maxLength="3"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'UPI' && (
                <div className="p-3 border rounded-3 bg-light text-center">
                  <h5 className="fw-bold mb-3 text-navy">Pay using UPI ID</h5>
                  <div className="form-group col-md-8 mx-auto text-start mb-3">
                    <label className="form-label small fw-semibold text-muted">UPI Virtual Address (VPA)</label>
                    <input 
                      type="text" 
                      className="form-control bg-white" 
                      placeholder="username@bank"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      required
                    />
                  </div>
                  <div className="my-4 d-flex flex-column align-items-center">
                    <p className="small text-muted mb-2">Or scan the QR code to pay instantly</p>
                    <div className="bg-white p-3 rounded-3 shadow-sm border d-inline-block">
                      <i className="fa-solid fa-qrcode fa-5x text-navy"></i>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'Cash' && (
                <div className="p-4 border rounded-3 bg-light text-center">
                  <div className="text-warning mb-3"><i className="fa-solid fa-circle-exclamation fa-3x"></i></div>
                  <h5 className="fw-bold text-navy mb-2">Pay Cash at Counter</h5>
                  <p className="text-muted small col-md-10 mx-auto mb-0">
                    Your flight ticket reservation will be held for <strong className="text-danger">2 hours</strong>. Please visit the SkyFly ticketing desk at the departure airport to complete the payment and receive your printed boarding pass.
                  </p>
                </div>
              )}

              <hr className="my-4" />

              <button type="submit" className="btn btn-primary w-100 py-3 fw-bold text-uppercase rounded-3">
                Pay ${totalPrice} Now <i className="fa-solid fa-lock ms-2"></i>
              </button>
            </form>
          </div>
        </div>

        {/* Price Breakdown Sidebar Column */}
        <div className="col-lg-5 text-start">
          <div className="card border-0 rounded-4 shadow-sm p-4 bg-white mb-4">
            <h5 className="fw-bold text-navy mb-3"><i className="fa-solid fa-cart-shopping text-primary me-2"></i> Booking Summary</h5>
            
            <div className="bg-light p-3 rounded-3 mb-3">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted small">Airline:</span>
                <span className="fw-bold text-navy small">{flight.airline}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted small">Flight No:</span>
                <span className="fw-bold font-monospace small text-primary">{flight.flightNo}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted small">Route:</span>
                <span className="fw-bold text-navy small">{flight.source.split(' ')[0]} → {flight.destination.split(' ')[0]}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted small">Seats Selected:</span>
                <span className="fw-bold font-monospace small text-success">{seatsSelected.join(', ')}</span>
              </div>
            </div>

            <hr />

            <div className="mb-4">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Base Price ({passengersCount} Passengers):</span>
                <span className="fw-bold text-navy">${flight.price} × {passengersCount}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Taxes & Surcharges:</span>
                <span className="fw-semibold text-success">Included</span>
              </div>
              <div className="d-flex justify-content-between mt-3 pt-3 border-top border-secondary-subtle">
                <span className="fw-bold h5 text-navy">Total Due</span>
                <span className="fw-bold h4 text-primary">${totalPrice}</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onNavigate('seat-selection')} 
            className="btn btn-outline-secondary w-100 fw-bold py-2 rounded-3"
          >
            <i className="fa-solid fa-arrow-left me-1"></i> Back to Seat Selection
          </button>
        </div>
      </div>
    </div>
  );
}
