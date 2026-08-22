import React from 'react';
import { Search, Star, Clock, Ticket, Film, Calendar } from 'lucide-react';

export const MovieGrid = ({
  movies,
  loading,
  searchQuery,
  setSearchQuery,
  selectedGenre,
  setSelectedGenre,
  onSelectMovie
}) => {
  const genres = ['ALL', 'Action', 'Sci-Fi', 'Horror', 'Mystery', 'Drama', 'Adventure', 'Animation', 'Comedy', 'Sport'];

  return (
    <section style={{ maxWidth: '1360px', margin: '32px auto 80px', padding: '0 16px' }}>
      {/* Header & Filters */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px',
        marginBottom: '28px'
      }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Film color="#6366f1" size={28} />
            2025 Acclaimed & Blockbuster Screenings
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
            Top acclaimed critic picks, most anticipated blockbusters & sequels of 2025
          </p>
        </div>

        {/* Search Bar */}
        <div style={{
          position: 'relative',
          width: '320px',
          maxWidth: '100%'
        }}>
          <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search movie, director, cast..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '12px',
              padding: '10px 16px 10px 42px',
              color: '#fff',
              fontSize: '0.9rem',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#6366f1'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)'}
          />
        </div>
      </div>

      {/* Genre Filter Pills */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        overflowX: 'auto',
        paddingBottom: '12px',
        marginBottom: '32px'
      }}>
        {genres.map((g) => {
          const isSelected = selectedGenre === g;
          return (
            <button
              key={g}
              onClick={() => setSelectedGenre(g)}
              style={{
                background: isSelected ? 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' : 'rgba(255, 255, 255, 0.05)',
                color: isSelected ? '#fff' : '#94a3b8',
                border: isSelected ? '1px solid #818cf8' : '1px solid rgba(255, 255, 255, 0.08)',
                padding: '8px 18px',
                borderRadius: '9999px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap'
              }}
            >
              {g}
            </button>
          );
        })}
      </div>

      {/* Movies Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
          <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>Loading CineVista experiences...</div>
        </div>
      ) : movies.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Film size={48} color="#64748b" style={{ margin: '0 auto 16px' }} />
          <h3 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '8px' }}>No movies found</h3>
          <p style={{ color: '#94a3b8' }}>Try adjusting your search query or genre filter</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="glass-card"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              {/* Poster Image */}
              <div style={{ position: 'relative', height: '360px', overflow: 'hidden' }}>
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.06)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />

                {/* Rank / Premiere Badge */}
                <div style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  background: index < 10 
                    ? 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' 
                    : 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)',
                  padding: '4px 9px',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#fff',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em'
                }}>
                  {index < 10 ? '✨ 2025 Acclaimed' : '🚀 2025 Blockbuster'}
                </div>

                {/* Rating Badge */}
                <div style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  background: 'rgba(15, 23, 42, 0.85)',
                  backdropFilter: 'blur(8px)',
                  padding: '4px 10px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#fbbf24',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  border: '1px solid rgba(251, 191, 36, 0.3)'
                }}>
                  <Star size={13} fill="#fbbf24" />
                  {movie.rating || 'PG-13'}
                </div>

                {/* Price Tag */}
                <div style={{
                  position: 'absolute',
                  bottom: '14px',
                  left: '14px',
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.9) 0%, rgba(79, 70, 229, 0.9) 100%)',
                  backdropFilter: 'blur(8px)',
                  padding: '4px 10px',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '0.8rem',
                  fontWeight: 700
                }}>
                  From LKR {movie.basePrice}
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.75rem', color: '#a5b4fc', fontWeight: 600 }}>
                    {movie.genre}
                  </span>
                  <span style={{ color: '#475569' }}>•</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#94a3b8', fontSize: '0.75rem' }}>
                    <Clock size={12} />
                    {movie.duration}m
                  </span>
                </div>

                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '10px',
                  lineHeight: 1.3
                }}>
                  {movie.title}
                </h3>

                <p style={{
                  color: '#94a3b8',
                  fontSize: '0.85rem',
                  lineHeight: 1.5,
                  marginBottom: '16px',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {movie.description}
                </p>

                {/* Showtimes preview */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  flexWrap: 'wrap',
                  marginBottom: '20px',
                  marginTop: 'auto'
                }}>
                  {(movie.showTimes ? movie.showTimes.split(',') : ['10:00', '13:30', '17:00']).slice(0, 3).map((time, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        color: '#cbd5e1'
                      }}
                    >
                      {time.trim()}
                    </span>
                  ))}
                  <span style={{ fontSize: '0.75rem', color: '#6366f1', fontWeight: 600 }}>
                    +more
                  </span>
                </div>

                {/* Action button */}
                <button
                  onClick={() => onSelectMovie(movie)}
                  className="btn-primary"
                  style={{ width: '100%', padding: '10px 0' }}
                >
                  <Ticket size={16} />
                  Book Tickets
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
