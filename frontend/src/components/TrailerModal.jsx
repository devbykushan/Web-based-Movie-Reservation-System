import React from 'react';
import { X, Play, Film } from 'lucide-react';

export const TrailerModal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ width: '800px', maxWidth: '96vw', padding: 0, overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          position: 'relative',
          padding: '16px 20px',
          background: 'rgba(15, 23, 42, 0.95)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Film size={18} color="#6366f1" />
            <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700 }}>
              {movie.title} &nbsp;•&nbsp; Official Cinema Trailer
            </h4>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#94a3b8',
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Video Simulation Player */}
        <div style={{
          position: 'relative',
          height: '420px',
          background: '#000000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img
            src={movie.posterUrl}
            alt={movie.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }}
          />

          <div style={{ position: 'absolute', textAlign: 'center', zIndex: 10 }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: 'rgba(99, 102, 241, 0.9)',
              boxShadow: '0 0 40px rgba(99, 102, 241, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <Play size={32} fill="#ffffff" color="#ffffff" style={{ marginLeft: '4px' }} />
            </div>

            <h3 style={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800 }}>{movie.title}</h3>
            <p style={{ color: '#cbd5e1', fontSize: '0.85rem', marginTop: '4px' }}>
              Directed by {movie.director} &nbsp;•&nbsp; {movie.genre}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
