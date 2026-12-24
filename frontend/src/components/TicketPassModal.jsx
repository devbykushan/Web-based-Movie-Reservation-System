import React, { useEffect } from 'react';
import { X, CheckCircle, QrCode, Download, Printer, Film, MapPin, Calendar, Clock, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const TicketPassModal = ({ ticket, onClose, onBookMore }) => {
  useEffect(() => {
    if (!ticket) return;
    // Confetti celebration burst
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#f43f5e', '#fbbf24', '#34d399']
      });
    } catch {
      // Ignored if confetti not loaded
    }
  }, [ticket]);

  if (!ticket) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ width: '600px', maxWidth: '95vw', padding: '24px', background: '#0b1120' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Header */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.15)',
            border: '2px solid #10b981',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            boxShadow: '0 0 25px rgba(16, 185, 129, 0.4)'
          }}>
            <CheckCircle color="#10b981" size={32} />
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
            Booking Confirmed!
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '4px' }}>
            Your digital pass is ready. Please present this QR code at the theater entrance.
          </p>
        </div>

        {/* Digital Ticket Card */}
        <div className="ticket-card" style={{ marginBottom: '24px' }}>
          {/* Ticket Header */}
          <div style={{
            padding: '20px 24px',
            background: 'rgba(255, 255, 255, 0.04)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Film size={20} color="#6366f1" />
              <span className="brand-font" style={{ fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>
                CINE<span style={{ color: '#6366f1' }}>VISTA</span> PASS
              </span>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.7rem', color: '#94a3b8', display: 'block' }}>REFERENCE</span>
              <span style={{ fontWeight: 800, color: '#fbbf24', fontSize: '0.95rem', letterSpacing: '0.05em' }}>
                {ticket.bookingReference}
              </span>
            </div>
          </div>

          {/* Ticket Body */}
          <div style={{ padding: '24px', display: 'flex', gap: '20px', alignItems: 'center' }}>
            {ticket.moviePoster && (
              <img
                src={ticket.moviePoster}
                alt={ticket.movieTitle}
                style={{
                  width: '90px',
                  height: '125px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.6)'
                }}
              />
            )}

            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: '8px' }}>
                {ticket.movieTitle}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: '#cbd5e1' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={14} color="#a5b4fc" />
                  <span>{ticket.theaterName}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Calendar size={14} color="#a5b4fc" />
                  <span>{ticket.bookingDate}</span>
                  <span style={{ color: '#64748b' }}>•</span>
                  <Clock size={14} color="#a5b4fc" />
                  <strong style={{ color: '#fff' }}>{ticket.showtime}</strong>
                </div>
              </div>

              {/* Seats Row */}
              <div style={{ marginTop: '12px' }}>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8', display: 'block', marginBottom: '4px' }}>SEATS</span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {(ticket.seatNumbers || []).map((s, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: '#6366f1',
                        color: '#fff',
                        fontWeight: 800,
                        fontSize: '0.85rem',
                        padding: '2px 8px',
                        borderRadius: '6px'
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Perforated Divider */}
          <div className="ticket-divider">
            <div className="ticket-notch-left" />
            <div className="ticket-notch-right" />
          </div>

          {/* Ticket Footer with QR Code */}
          <div style={{
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(0, 0, 0, 0.25)'
          }}>
            <div>
              <span style={{ fontSize: '0.7rem', color: '#94a3b8', display: 'block' }}>TOTAL PAID</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#34d399' }}>
                LKR {ticket.totalPaid?.toLocaleString()}
              </span>
              <span style={{ fontSize: '0.7rem', color: '#64748b', display: 'block', marginTop: '2px' }}>
                Paid via Card ({ticket.paymentCode || 'Verified'})
              </span>
            </div>

            {/* QR Code Graphic Box */}
            <div style={{
              background: '#ffffff',
              padding: '8px',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
            }}>
              <QrCode size={64} color="#000000" />
              <span style={{ fontSize: '0.6rem', color: '#000', fontWeight: 800, marginTop: '2px' }}>
                SCAN AT ENTRY
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            onClick={handlePrint}
            className="btn-secondary"
            style={{ flex: 1, padding: '12px' }}
          >
            <Printer size={16} />
            Print / Save Pass
          </button>

          <button
            onClick={onBookMore}
            className="btn-primary"
            style={{ flex: 1, padding: '12px' }}
          >
            Book More Movies
          </button>
        </div>
      </div>
    </div>
  );
};
