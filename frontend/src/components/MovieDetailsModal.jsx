import React, { useState } from 'react';
import { X, Star, Clock, Calendar, MapPin, Play, Ticket, ChevronRight, Award } from 'lucide-react';

export const MovieDetailsModal = ({
  movie,
  theaters,
  onClose,
  onProceedToSeats,
  onWatchTrailer
}) => {
  // Generate next 5 days
  const today = new Date();
  const dateOptions = Array.from({ length: 5 }).map((_, idx) => {
    const d = new Date(today);
    d.setDate(today.getDate() + idx);
    return {
      iso: d.toISOString().split('T')[0],
      dayName: idx === 0 ? 'Today' : idx === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' }),
      dateStr: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };
  });

  const [selectedDate, setSelectedDate] = useState(dateOptions[0].iso);
  const [selectedTheater, setSelectedTheater] = useState(theaters[0]?.id || 1);
  const showtimeList = movie?.showTimes ? movie.showTimes.split(',').map(s => s.trim()) : ['10:00', '13:30', '17:00', '20:30'];
  const [selectedShowtime, setSelectedShowtime] = useState(showtimeList[0]);

  if (!movie) return null;

  const handleContinue = () => {
    const theaterObj = theaters.find(t => t.id === Number(selectedTheater)) || theaters[0];
    onProceedToSeats({
      movie,
      date: selectedDate,
      theater: theaterObj,
      showtime: selectedShowtime
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ width: '850px', maxWidth: '95vw', padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Backdrop */}
        <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
          <img
            src={movie.posterUrl}
            alt={movie.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.4) blur(4px)',
              transform: 'scale(1.1)'
            }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(0deg, #0f172a 0%, rgba(15, 23, 42, 0.6) 100%)'
          }} />

          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '18px',
              right: '18px',
              background: 'rgba(0, 0, 0, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#fff',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10
            }}
          >
            <X size={18} />
          </button>

          {/* Movie Thumbnail & Header Info */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '28px',
            right: '28px',
            display: 'flex',
            alignItems: 'flex-end',
            gap: '24px'
          }}>
            <img
              src={movie.posterUrl}
              alt={movie.title}
              style={{
                width: '110px',
                height: '160px',
                objectFit: 'cover',
                borderRadius: '12px',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.8)',
                marginBottom: '-10px'
              }}
            />

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span className="badge-rating">
                  <Star size={13} fill="#fbbf24" color="#fbbf24" />
                  {movie.rating || 'PG-13'}
                </span>
                <span className="badge-genre">{movie.genre}</span>
                <span style={{ color: '#94a3b8', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={13} /> {movie.duration} min
                </span>
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', lineHeight: 1.2 }}>
                {movie.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '28px' }}>
          {/* Synopsis */}
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ fontSize: '0.95rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
              Synopsis
            </h4>
            <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.6 }}>
              {movie.description}
            </p>
          </div>

          {/* Director & Cast */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '16px 20px',
            borderRadius: '14px',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            marginBottom: '28px'
          }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block' }}>DIRECTOR</span>
              <span style={{ color: '#fff', fontWeight: 600, fontSize: '0.95rem' }}>{movie.director}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block' }}>STARRING</span>
              <span style={{ color: '#fff', fontWeight: 600, fontSize: '0.95rem' }}>{movie.cast}</span>
            </div>
          </div>

          {/* 1. Date Selector */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>
              <Calendar size={18} color="#6366f1" />
              1. Select Date
            </label>
            <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '6px' }}>
              {dateOptions.map((d) => {
                const isSelected = selectedDate === d.iso;
                return (
                  <button
                    key={d.iso}
                    onClick={() => setSelectedDate(d.iso)}
                    style={{
                      flex: '1',
                      minWidth: '100px',
                      background: isSelected ? 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' : 'rgba(255, 255, 255, 0.05)',
                      border: isSelected ? '1px solid #818cf8' : '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '12px',
                      padding: '12px 10px',
                      color: isSelected ? '#fff' : '#94a3b8',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{d.dayName}</div>
                    <div style={{ fontSize: '1rem', fontWeight: 800, marginTop: '2px', color: isSelected ? '#fff' : '#e2e8f0' }}>
                      {d.dateStr}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Cinema Hall / Theater Selector */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>
              <MapPin size={18} color="#6366f1" />
              2. Select Cinema Experience
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
              {theaters.map((t) => {
                const isSelected = selectedTheater === t.id;
                return (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTheater(t.id)}
                    style={{
                      background: isSelected ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                      border: isSelected ? '1.5px solid #6366f1' : '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '12px',
                      padding: '14px',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 700, color: isSelected ? '#a5b4fc' : '#fff', fontSize: '0.95rem' }}>
                        {t.theaterName}
                      </span>
                      {isSelected && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6366f1' }} />}
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>
                      {t.description || `${t.totalSeats} Premium Seats`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Showtime Selector */}
          <div style={{ marginBottom: '32px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>
              <Clock size={18} color="#6366f1" />
              3. Select Showtime
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {showtimeList.map((time) => {
                const isSelected = selectedShowtime === time;
                return (
                  <button
                    key={time}
                    onClick={() => setSelectedShowtime(time)}
                    style={{
                      background: isSelected ? '#6366f1' : 'rgba(255, 255, 255, 0.06)',
                      border: isSelected ? '1px solid #818cf8' : '1px solid rgba(255, 255, 255, 0.1)',
                      color: isSelected ? '#fff' : '#e2e8f0',
                      padding: '10px 20px',
                      borderRadius: '10px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontSize: '0.95rem',
                      transition: 'all 0.2s',
                      boxShadow: isSelected ? '0 0 15px rgba(99, 102, 241, 0.5)' : 'none'
                    }}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '20px' }}>
            <button
              onClick={() => onWatchTrailer(movie)}
              className="btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Play size={16} />
              Watch Trailer
            </button>

            <button
              onClick={handleContinue}
              className="btn-primary"
              style={{ padding: '12px 32px', fontSize: '1rem' }}
            >
              <Ticket size={18} />
              Proceed to Seat Selection
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
