import React, { useState, useEffect } from 'react';
import { X, Clock, ShieldCheck, ChevronRight, AlertCircle, Sparkles } from 'lucide-react';
import { api } from '../services/api';

export const SeatPickerModal = ({
  bookingContext,
  onClose,
  onProceedToCheckout
}) => {
  const { movie, theater, showtime, date } = bookingContext;
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes timer

  useEffect(() => {
    // Fetch live seats from API
    setLoading(true);
    api.getTheaterSeats(theater.id, movie.id, showtime, date)
      .then((data) => {
        setSeats(data || []);
      })
      .finally(() => setLoading(false));
  }, [theater.id, movie.id, showtime, date]);

  // Reservation countdown timer
  useEffect(() => {
    if (selectedSeats.length === 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [selectedSeats.length]);

  const toggleSeat = (seat) => {
    if (seat.seatStatus === 'OCCUPIED' || seat.seatStatus === 'BLOCKED') return;

    if (selectedSeats.some((s) => s.id === seat.id)) {
      setSelectedSeats(selectedSeats.filter((s) => s.id !== seat.id));
    } else {
      if (selectedSeats.length >= 8) {
        alert('You can select up to 8 seats per reservation.');
        return;
      }
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  // Group seats by row
  const rowMap = {};
  seats.forEach((seat) => {
    const rowKey = seat.seatNumber ? seat.seatNumber.charAt(0) : 'A';
    if (!rowMap[rowKey]) rowMap[rowKey] = [];
    rowMap[rowKey].push(seat);
  });

  // Calculate pricing
  const vipCount = selectedSeats.filter(s => s.seatSection === 'VIP').length;
  const regularCount = selectedSeats.length - vipCount;
  const vipPrice = movie.basePrice * 1.5;
  const regularPrice = movie.basePrice;
  const subtotal = (vipCount * vipPrice) + (regularCount * regularPrice);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) return;
    onProceedToCheckout({
      ...bookingContext,
      selectedSeats,
      vipCount,
      regularCount,
      subtotal
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ width: '960px', maxWidth: '96vw', padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div style={{
          padding: '20px 28px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(15, 23, 42, 0.95)'
        }}>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff' }}>
              {movie.title}
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '2px' }}>
              {theater.theaterName} &nbsp;•&nbsp; <strong style={{ color: '#a5b4fc' }}>{date}</strong> at <strong style={{ color: '#a5b4fc' }}>{showtime}</strong>
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {selectedSeats.length > 0 && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                padding: '6px 12px',
                borderRadius: '8px',
                color: '#f87171',
                fontSize: '0.85rem',
                fontWeight: 700
              }}>
                <Clock size={14} />
                Seats held: {formatTime(timeLeft)}
              </div>
            )}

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

        {/* Studio Seat Map Body */}
        <div style={{ padding: '32px 28px', background: '#0a0f1d' }}>
          {/* Curved Cinema Screen Visual */}
          <div className="cinema-screen-container">
            <div className="cinema-screen" />
            <div className="screen-light" />
            <span style={{ fontSize: '0.75rem', color: '#64748b', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '4px' }}>
              ALL EYES ON SCREEN
            </span>
          </div>

          {/* Seat Grid */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
              Loading auditorium seats...
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', margin: '24px 0 36px' }}>
              {Object.keys(rowMap).sort().map((rowLetter) => {
                const rowSeats = rowMap[rowLetter].sort((a, b) => a.columnNumber - b.columnNumber);
                const isVipRow = rowSeats[0]?.seatSection === 'VIP';

                return (
                  <div key={rowLetter} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {/* Row Label */}
                    <span style={{
                      width: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: isVipRow ? '#fbbf24' : '#64748b',
                      textAlign: 'center'
                    }}>
                      {rowLetter}
                    </span>

                    {/* Seats in Row */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {rowSeats.map((seat) => {
                        const isSelected = selectedSeats.some((s) => s.id === seat.id);
                        const isOccupied = seat.seatStatus === 'OCCUPIED' || seat.seatStatus === 'BLOCKED';
                        const isVip = seat.seatSection === 'VIP';

                        let seatClass = 'seat';
                        if (isOccupied) seatClass += ' occupied';
                        else if (isSelected) seatClass += ' selected';
                        else if (isVip) seatClass += ' available-vip';
                        else seatClass += ' available-regular';

                        return (
                          <div
                            key={seat.id}
                            className={seatClass}
                            onClick={() => toggleSeat(seat)}
                            title={`${seat.seatNumber} (${isVip ? 'VIP LKR ' + vipPrice : 'Regular LKR ' + regularPrice})`}
                          >
                            {seat.columnNumber}
                          </div>
                        );
                      })}
                    </div>

                    {/* Row Label Right */}
                    <span style={{
                      width: '20px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: isVipRow ? '#fbbf24' : '#64748b',
                      textAlign: 'center'
                    }}>
                      {rowLetter}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Seat Legend */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            flexWrap: 'wrap',
            padding: '14px 20px',
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.06)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#cbd5e1' }}>
              <div className="seat available-regular" style={{ width: '18px', height: '18px', cursor: 'default' }} />
              Regular (LKR {regularPrice})
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#fbbf24' }}>
              <div className="seat available-vip" style={{ width: '18px', height: '18px', cursor: 'default' }} />
              VIP Lounge (LKR {vipPrice})
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#a5b4fc' }}>
              <div className="seat selected" style={{ width: '18px', height: '18px', cursor: 'default' }} />
              Selected
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#64748b' }}>
              <div className="seat occupied" style={{ width: '18px', height: '18px', cursor: 'default' }} />
              Occupied
            </div>
          </div>
        </div>

        {/* Selected Seats Bottom Drawer */}
        <div style={{
          padding: '20px 28px',
          background: '#0f172a',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block' }}>SELECTED SEATS</span>
            {selectedSeats.length > 0 ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginTop: '4px' }}>
                {selectedSeats.map((s) => (
                  <span
                    key={s.id}
                    style={{
                      background: s.seatSection === 'VIP' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                      border: s.seatSection === 'VIP' ? '1px solid #f59e0b' : '1px solid #6366f1',
                      color: s.seatSection === 'VIP' ? '#fbbf24' : '#a5b4fc',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      fontWeight: 700
                    }}
                  >
                    {s.seatNumber}
                  </span>
                ))}
              </div>
            ) : (
              <span style={{ fontSize: '0.9rem', color: '#64748b' }}>Please tap on available seats above</span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block' }}>SUBTOTAL</span>
              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>
                LKR {subtotal.toLocaleString()}
              </span>
            </div>

            <button
              onClick={handleProceed}
              disabled={selectedSeats.length === 0}
              className="btn-primary"
              style={{
                padding: '12px 28px',
                fontSize: '1rem',
                opacity: selectedSeats.length === 0 ? 0.45 : 1,
                cursor: selectedSeats.length === 0 ? 'not-allowed' : 'pointer'
              }}
            >
              Checkout ({selectedSeats.length} seats)
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
