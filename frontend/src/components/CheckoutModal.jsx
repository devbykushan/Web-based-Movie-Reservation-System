import React, { useState } from 'react';
import { X, CreditCard, Tag, Check, ShieldCheck, Ticket, AlertCircle, Sparkles, ChevronRight } from 'lucide-react';
import { api } from '../services/api';

export const CheckoutModal = ({
  checkoutContext,
  onClose,
  onPaymentSuccess
}) => {
  const { movie, theater, showtime, date, selectedSeats, vipCount, regularCount, subtotal } = checkoutContext;

  const [couponCode, setCouponCode] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Payment Form
  const [paymentMethod, setPaymentMethod] = useState('CARD');
  const [cardHolder, setCardHolder] = useState('Alexander Wright');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('888');
  const [processing, setProcessing] = useState(false);

  const bookingFee = 150.0;
  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0.0;
  const finalTotal = Math.max(0, subtotal + bookingFee - discountAmount);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setCouponLoading(true);
    setCouponError('');
    try {
      const res = await api.applyCoupon(couponCode, subtotal);
      if (res.valid) {
        setAppliedCoupon(res);
      } else {
        setCouponError(res.message || 'Invalid coupon code');
      }
    } catch (err) {
      setCouponError(err.message || 'Coupon could not be applied');
    } finally {
      setCouponLoading(false);
    }
  };

  const handleProcessPayment = async () => {
    setProcessing(true);
    try {
      // 1. Create booking on backend first
      const seatIds = selectedSeats.map(s => s.id);
      const bookingRes = await api.createBooking({
        movieId: movie.id,
        theaterId: theater.id,
        showtime,
        date,
        seatIds,
        totalPrice: finalTotal
      });

      const bookingRef = bookingRes.bookingReference || ('CV-' + Math.random().toString(36).substring(2, 8).toUpperCase());

      // 2. Process simulated payment
      const paymentRes = await api.processPayment({
        bookingReference: bookingRef,
        paymentMethod: paymentMethod,
        discountAmount: discountAmount,
        couponCode: appliedCoupon ? appliedCoupon.couponCode : null,
        cardHolderName: cardHolder,
        cardNumber: cardNumber,
        movieTitle: movie.title,
        moviePoster: movie.posterUrl,
        theaterName: theater.theaterName,
        showtime,
        bookingDate: date,
        seatNumbers: selectedSeats.map(s => s.seatNumber),
        finalAmount: finalTotal
      });

      onPaymentSuccess(paymentRes.ticket || {
        bookingReference: bookingRef,
        movieTitle: movie.title,
        moviePoster: movie.posterUrl,
        theaterName: theater.theaterName,
        showtime,
        bookingDate: date,
        seatNumbers: selectedSeats.map(s => s.seatNumber),
        totalPaid: finalTotal,
        discount: discountAmount,
        paymentCode: 'PAY-' + Date.now(),
        confirmedAt: new Date().toISOString()
      });
    } catch (err) {
      alert('Payment processing error: ' + err.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ width: '840px', maxWidth: '96vw', padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          padding: '20px 28px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(15, 23, 42, 0.95)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CreditCard color="#6366f1" size={24} />
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff' }}>
              Checkout & Payment
            </h3>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#94a3b8',
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Content Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px',
          padding: '28px',
          background: '#0a0f1d'
        }}>
          {/* Left Column: Order Summary */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
              Order Summary
            </h4>

            {/* Movie Info Card */}
            <div style={{
              display: 'flex',
              gap: '14px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '14px',
              borderRadius: '14px',
              marginBottom: '20px'
            }}>
              <img
                src={movie.posterUrl}
                alt={movie.title}
                style={{ width: '60px', height: '85px', objectFit: 'cover', borderRadius: '8px' }}
              />
              <div style={{ flex: 1 }}>
                <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 700 }}>{movie.title}</h4>
                <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '2px' }}>{theater.theaterName}</p>
                <div style={{ fontSize: '0.8rem', color: '#a5b4fc', marginTop: '6px' }}>
                  {date} at {showtime}
                </div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderRadius: '14px',
              padding: '16px 18px',
              marginBottom: '20px'
            }}>
              {vipCount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '8px' }}>
                  <span>VIP Lounge ({vipCount}x @ LKR {movie.basePrice * 1.5})</span>
                  <span style={{ fontWeight: 600 }}>LKR {(vipCount * movie.basePrice * 1.5).toLocaleString()}</span>
                </div>
              )}

              {regularCount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '8px' }}>
                  <span>Regular ({regularCount}x @ LKR {movie.basePrice})</span>
                  <span style={{ fontWeight: 600 }}>LKR {(regularCount * movie.basePrice).toLocaleString()}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '8px' }}>
                <span>Booking & Tech Fee</span>
                <span style={{ fontWeight: 600 }}>LKR {bookingFee.toLocaleString()}</span>
              </div>

              {appliedCoupon && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#34d399', marginBottom: '8px' }}>
                  <span>Promo Discount ({appliedCoupon.couponCode})</span>
                  <span style={{ fontWeight: 700 }}>- LKR {discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div style={{ borderTop: '1px dashed rgba(255, 255, 255, 0.1)', paddingTop: '12px', marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>Total Amount</span>
                <span style={{ color: '#6366f1', fontWeight: 800, fontSize: '1.4rem' }}>
                  LKR {finalTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Coupon applicator */}
            <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                placeholder="Promo code (e.g. CINEMA20)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                style={{
                  flex: 1,
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  color: '#fff',
                  fontSize: '0.85rem',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                disabled={couponLoading || !couponCode.trim()}
                className="btn-secondary"
                style={{ padding: '10px 16px', fontSize: '0.85rem' }}
              >
                {couponLoading ? '...' : 'Apply'}
              </button>
            </form>

            {appliedCoupon && (
              <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Check size={14} /> Coupon {appliedCoupon.couponCode} applied successfully!
              </div>
            )}

            {couponError && (
              <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#f87171', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertCircle size={14} /> {couponError}
              </div>
            )}
          </div>

          {/* Right Column: Payment Method */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
              Payment Information
            </h4>

            {/* Card Simulation Box */}
            <div style={{
              background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              borderRadius: '16px',
              padding: '20px',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.5)',
              marginBottom: '20px',
              position: 'relative'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <Sparkles color="#fbbf24" size={20} />
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#a5b4fc', letterSpacing: '0.1em' }}>
                  CINEVISTA SECURE PAY
                </span>
              </div>

              <div style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.15em', color: '#ffffff', marginBottom: '16px' }}>
                {cardNumber}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <span style={{ fontSize: '0.65rem', color: '#a5b4fc', display: 'block' }}>CARDHOLDER</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>{cardHolder}</span>
                </div>
                <div>
                  <span style={{ fontSize: '0.65rem', color: '#a5b4fc', display: 'block' }}>EXPIRES</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>{expiry}</span>
                </div>
              </div>
            </div>

            {/* Card Inputs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block', marginBottom: '4px' }}>CARDHOLDER NAME</label>
                <input
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    padding: '10px 12px',
                    color: '#fff',
                    fontSize: '0.85rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block', marginBottom: '4px' }}>EXPIRY</label>
                  <input
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    style={{
                      width: '100%',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      color: '#fff',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block', marginBottom: '4px' }}>CVV</label>
                  <input
                    type="password"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    maxLength="4"
                    style={{
                      width: '100%',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      color: '#fff',
                      fontSize: '0.85rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Pay Button */}
            <button
              onClick={handleProcessPayment}
              disabled={processing}
              className="btn-primary"
              style={{ width: '100%', padding: '14px 0', fontSize: '1.05rem' }}
            >
              {processing ? (
                'Securing Seats & Processing...'
              ) : (
                <>
                  <ShieldCheck size={18} />
                  Pay LKR {finalTotal.toLocaleString()} & Confirm
                </>
              )}
            </button>

            <p style={{ fontSize: '0.75rem', color: '#64748b', textAlign: 'center', marginTop: '12px' }}>
              🔒 256-bit encrypted checkout. Instant digital ticket generated.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
