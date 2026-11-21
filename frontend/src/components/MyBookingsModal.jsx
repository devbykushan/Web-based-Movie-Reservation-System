import React, { useState, useEffect } from 'react';
import { X, Ticket, Calendar, Clock, MapPin, AlertCircle, Ban, Eye, RefreshCw } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const MyBookingsModal = ({ onClose, onViewTicket }) => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await api.getMyBookings(user?.id);
      setBookings(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const handleCancelBooking = async (reference) => {
    if (!window.confirm(`Are you sure you want to cancel booking ${reference}?`)) return;

    try {
      await api.cancelBooking(reference);
      fetchBookings();
    } catch (err) {
      alert('Could not cancel booking: ' + err.message);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ width: '800px', maxWidth: '96vw', padding: 0 }}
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
            <Ticket color="#6366f1" size={24} />
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff' }}>
                My Reservations
              </h3>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Manage your active tickets and reservation history
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={fetchBookings}
              title="Refresh"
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
              <RefreshCw size={15} />
            </button>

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
        </div>

        {/* Content Body */}
        <div style={{ padding: '24px', background: '#0a0f1d', minHeight: '350px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
              Loading your bookings...
            </div>
          ) : bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
              <Ticket size={48} color="#64748b" style={{ margin: '0 auto 16px' }} />
              <h4 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '6px' }}>No bookings found</h4>
              <p style={{ fontSize: '0.9rem' }}>Browse movies and reserve your first cinema pass today!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {bookings.map((b) => {
                const isConfirmed = b.status === 'CONFIRMED';
                const isCancelled = b.status === 'CANCELLED';

                return (
                  <div
                    key={b.id || b.bookingReference}
                    className="glass-card"
                    style={{
                      padding: '18px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '16px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      {b.moviePoster && (
                        <img
                          src={b.moviePoster}
                          alt={b.movieTitle}
                          style={{ width: '55px', height: '78px', objectFit: 'cover', borderRadius: '8px' }}
                        />
                      )}

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span style={{
                            background: isConfirmed ? 'rgba(16, 185, 129, 0.15)' : isCancelled ? 'rgba(239, 68, 68, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                            color: isConfirmed ? '#34d399' : isCancelled ? '#f87171' : '#fbbf24',
                            border: `1px solid ${isConfirmed ? 'rgba(16, 185, 129, 0.3)' : isCancelled ? 'rgba(239, 68, 68, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`,
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            padding: '2px 8px',
                            borderRadius: '6px'
                          }}>
                            {b.status}
                          </span>

                          <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>
                            Ref: {b.bookingReference}
                          </span>
                        </div>

                        <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
                          {b.movieTitle || 'Movie Reservation'}
                        </h4>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.8rem', color: '#94a3b8', marginTop: '4px', flexWrap: 'wrap' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <MapPin size={12} /> {b.theaterName || 'Main Screen'}
                          </span>
                          <span>•</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Calendar size={12} /> {b.bookingDate} at {b.showtime}
                          </span>
                        </div>

                        {/* Seats */}
                        <div style={{ display: 'flex', gap: '4px', marginTop: '8px' }}>
                          {(b.seatNumbers || []).map((s, idx) => (
                            <span
                              key={idx}
                              style={{
                                background: '#1e293b',
                                color: '#a5b4fc',
                                border: '1px solid rgba(99, 102, 241, 0.3)',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                padding: '1px 6px',
                                borderRadius: '4px'
                              }}
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right side Price & Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'block' }}>TOTAL</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff' }}>
                          LKR {(b.totalPrice || 0).toLocaleString()}
                        </span>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        {isConfirmed && (
                          <button
                            onClick={() => {
                              onClose();
                              onViewTicket({
                                bookingReference: b.bookingReference,
                                movieTitle: b.movieTitle,
                                moviePoster: b.moviePoster,
                                theaterName: b.theaterName,
                                showtime: b.showtime,
                                bookingDate: b.bookingDate,
                                seatNumbers: b.seatNumbers,
                                totalPaid: b.totalPrice,
                                confirmedAt: b.createdAt
                              });
                            }}
                            className="btn-primary"
                            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
                          >
                            <Eye size={14} />
                            View Ticket
                          </button>
                        )}

                        {!isCancelled && (
                          <button
                            onClick={() => handleCancelBooking(b.bookingReference)}
                            className="btn-secondary"
                            style={{ padding: '8px 12px', fontSize: '0.85rem', color: '#f87171' }}
                            title="Cancel Booking"
                          >
                            <Ban size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
